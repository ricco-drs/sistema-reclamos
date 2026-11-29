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


def git(*args):
    return subprocess.check_output(["git", *args], cwd=RAIZ)


def medir(revision, cloc):
    if git("rev-parse", "--is-shallow-repository").strip() == b"true":
        raise SystemExit("Descarga el historial completo con git fetch --unshallow.")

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
        raise SystemExit(f"cloc no cubrió el alcance esperado. Archivos faltantes: {faltantes}")

    filas = []
    for archivo, datos in por_archivo.items():
        historial = git(
            "-c", "diff.renameLimit=0", "log", "--follow", "--no-merges",
            f"--since-as-filter={DESDE}", "--format=%H", commit, "--", archivo,
        )
        cambios = len(set(historial.splitlines()))
        complejidad = datos["code"]
        filas.append((archivo, cambios, complejidad, cambios * complejidad))
    return sorted(filas, key=lambda fila: (-fila[3], fila[0]))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Cruza líneas de código por archivo con cambios en Git.")
    parser.add_argument("revision", help="Commit de código que se quiere medir")
    parser.add_argument("--todos", action="store_true", help="Incluye todos los archivos medidos")
    parser.add_argument("--cloc", nargs="+", default=["cloc"], help="Comando de cloc 2.06")
    args = parser.parse_args()

    filas = medir(args.revision, args.cloc)
    sys.stdout.reconfigure(encoding="utf-8", newline="")
    salida = csv.writer(sys.stdout, lineterminator="\n")
    salida.writerow(("archivo", "cambios", "complejidad", "producto"))
    salida.writerows(filas if args.todos else filas[:30])
