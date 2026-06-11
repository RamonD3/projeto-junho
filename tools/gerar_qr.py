"""Gera o QR code da homenagem em alta resolucao, pronto para imprimir.

Uso:
    pip install "qrcode[pil]"
    python tools/gerar_qr.py https://seu-usuario.github.io/projeto-junho/
"""
import sys

import qrcode

URL_PADRAO = "https://SEU-USUARIO.github.io/projeto-junho/"


def main() -> None:
    url = sys.argv[1] if len(sys.argv) > 1 else URL_PADRAO
    if "SEU-USUARIO" in url:
        print("Aviso: passe a URL real como argumento. Exemplo:")
        print("  python tools/gerar_qr.py https://usuario.github.io/projeto/")

    # ERROR_CORRECT_H: o QR continua legivel mesmo impresso pequeno
    # ou com um adesivo/coracao colado no centro.
    qr = qrcode.QRCode(
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=24,
        border=2,
    )
    qr.add_data(url)
    qr.make(fit=True)

    img = qr.make_image(fill_color="#7a1f2b", back_color="white")
    img.save("qrcode.png")
    print(f"qrcode.png gerado ({img.size[0]}x{img.size[1]} px) apontando para:")
    print(f"  {url}")
    print("Imprima com pelo menos 3 cm de lado e teste o scan antes de entregar.")


if __name__ == "__main__":
    main()
