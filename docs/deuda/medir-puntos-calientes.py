import argparse
import csv
import io
import json
import subprocess
import sys
import tempfile
from pathlib import Path, PurePosixPath
from zipfile import ZipFile


RAIZ = Path(__file__).resolve().parents[2]
PROYECTOS = ("sistema-admin", "sistema-reclamos")
EXTENSIONES = {".cjs", ".css", ".html", ".java", ".js", ".jsx", ".mjs", ".sql", ".ts", ".tsx"}
DESDE = "2026-09-01T00:00:00-05:00"
IMPORTACION_ADMIN = "d40ddae59ef63db81a00e1867d5182ec8562b743"


def git(*args):
    return subprocess.check_output(["git", *args], cwd=RAIZ)


def medir(revision, cloc):
    if git("rev-parse", "--is-shallow-repository").strip() == b"true":
        raise SystemExit("Ejecuta git fetch --unshallow para descargar el historial completo.")

    commit = git("rev-parse", "--verify", f"{revision}^{{commit}}").decode().strip()
    archivos = git("ls-tree", "-r", "-z", "--name-only", commit, "--", *PROYECTOS)
    alcance = {
        archivo for archivo in archivos.decode("utf-8").split("\0")
        if PurePosixPath(archivo).suffix in EXTENSIONES
    }
    with tempfile.TemporaryDirectory() as temporal:
        copia = git("archive", "--format=zip", commit, "--", *PROYECTOS)
        with ZipFile(io.BytesIO(copia)) as zip_commit:
            for archivo in sorted(alcance):
                zip_commit.extract(archivo, temporal)

        resultado = subprocess.check_output(
            [*cloc, "--by-file", "--json", "--skip-uniqueness", *sorted(alcance)],
            cwd=temporal, encoding="utf-8",
        )

    por_archivo = json.loads(resultado)
    por_archivo.pop("header")
    por_archivo.pop("SUM")
    if por_archivo.keys() != alcance:
        faltantes = sorted(alcance - por_archivo.keys())
        raise SystemExit("Archivos sin resultado de cloc:\n" + "\n".join(faltantes))

    archivos_importados = set()
    inicio_admin = b""
    if git("merge-base", commit, IMPORTACION_ADMIN).decode().strip() == IMPORTACION_ADMIN:
        archivos_importados = set(git(
            "ls-tree", "-r", "--name-only", IMPORTACION_ADMIN, "--", "sistema-admin",
        ).decode("utf-8").splitlines())
        inicio_admin = git(
            "log", "-1", f"--since-as-filter={DESDE}", "--format=%H", f"{IMPORTACION_ADMIN}^2",
        ).strip()

    filas = []
    for archivo, datos in por_archivo.items():
        importado = archivo in archivos_importados
        rango = f"{IMPORTACION_ADMIN}..{commit}" if importado else commit
        historial = git(
            "-c", "diff.renameLimit=0", "log", "--follow", "--no-merges",
            f"--since-as-filter={DESDE}", "--format=%H", rango, "--", archivo,
        )
        commits = set(historial.splitlines())
        if inicio_admin and importado:
            commits.add(inicio_admin)
        cambios = len(commits)
        complejidad = datos["code"]
        filas.append((archivo, cambios, complejidad, cambios * complejidad))
    return filas


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Calcula los puntos calientes de TEFIIS.")
    parser.add_argument("revision", help="Commit que se quiere medir")
    parser.add_argument("--todos", action="store_true", help="Lista todos los archivos por complejidad")
    parser.add_argument("--cloc", nargs="+", default=["cloc"], help="Comando de cloc 2.06")
    args = parser.parse_args()

    filas = medir(args.revision, args.cloc)
    columna = 2 if args.todos else 3
    filas.sort(key=lambda fila: (-fila[columna], fila[0]))
    sys.stdout.reconfigure(encoding="utf-8", newline="")
    salida = csv.writer(sys.stdout, lineterminator="\n")
    salida.writerow(("archivo", "cambios", "complejidad", "producto"))
    salida.writerows(filas if args.todos else filas[:30])
