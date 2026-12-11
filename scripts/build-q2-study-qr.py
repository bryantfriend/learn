"""Build the single-page Q2 QR handout from the Learn guide catalog."""

import json
from pathlib import Path
import shutil

from reportlab.graphics.barcode.qr import QrCodeWidget
from reportlab.lib.colors import HexColor, white
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.pdfgen.canvas import Canvas


ROOT = Path(__file__).resolve().parents[1]
GUIDES = ROOT / "study-guides" / "q2"
PUBLIC = "https://bryantfriend.github.io/learn/study-guides/q2/"
PDF_NAME = "q2-study-guide-qr.pdf"
INK = HexColor("#162F34")
MUTED = HexColor("#426264")
LINE = HexColor("#C6D9D4")
TINT = HexColor("#E8F3EF")


def qr_code(pdf, url, x, y, size):
    code = QrCodeWidget(url, barLevel="M")
    code.qr.make()
    matrix = code.qr.modules
    quiet_zone = 4
    cell = size / (len(matrix) + 2 * quiet_zone)
    pdf.setFillColor(white)
    pdf.rect(x, y, size, size, fill=1, stroke=0)
    pdf.setFillColor(HexColor("#000000"))
    drawing = pdf.beginPath()
    for row, line in enumerate(matrix):
        for col, dark in enumerate(line):
            if dark:
                drawing.rect(x + (col + quiet_zone) * cell, y + size - (row + quiet_zone + 1) * cell, cell, cell)
    pdf.drawPath(drawing, fill=1, stroke=0)


def build(guides):
    pdf = Canvas(str(GUIDES / PDF_NAME), pagesize=A4, pageCompression=1)
    pdf.setTitle("Quarter 2 Study Guides - Scan to Study")
    pdf.setSubject("Five QR codes for the Learn platform")
    page_width, page_height = A4
    margin = 16 * mm
    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 27)
    pdf.drawString(margin, page_height - 25 * mm, "Quarter 2 Study Guides")
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 11)
    pdf.drawString(margin, page_height - 35 * mm, "Scan your class and subject with your phone camera.")
    pdf.drawString(margin, page_height - 41 * mm, "Choose English, Russian, Simplified Chinese or Turkish when the guide opens.")

    card_width, card_height = 85 * mm, 66 * mm
    gap_x, gap_y = 8 * mm, 7 * mm
    for index, guide in enumerate(guides):
        column, row = index % 2, index // 2
        left = margin + column * (card_width + gap_x)
        if index == len(guides) - 1 and len(guides) % 2:
            left = (page_width - card_width) / 2
        top = page_height - 49 * mm - row * (card_height + gap_y)
        bottom = top - card_height
        centre = left + card_width / 2
        pdf.setStrokeColor(LINE)
        pdf.setLineWidth(.8)
        pdf.roundRect(left, bottom, card_width, card_height, 3 * mm, stroke=1, fill=0)
        label = "Grade 8" if guide["group"] == "8" else guide["group"]
        pdf.setFillColor(TINT)
        pdf.roundRect(centre - 13 * mm, top - 10 * mm, 26 * mm, 6 * mm, 3 * mm, stroke=0, fill=1)
        pdf.setFillColor(INK)
        pdf.setFont("Helvetica-Bold", 10)
        pdf.drawCentredString(centre, top - 8 * mm, label)
        pdf.setFont("Helvetica-Bold", 15)
        subject = "Geography" if guide["subject"] == "geo" else "Global Perspectives"
        pdf.drawCentredString(centre, top - 17 * mm, subject)
        url = PUBLIC + guide["slug"] + "/"
        code_size = 45 * mm
        qr_code(pdf, url, centre - code_size / 2, bottom + 2 * mm, code_size)
        pdf.linkURL(url, (left, bottom, left + card_width, top), relative=0)

    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 9)
    pdf.drawCentredString(page_width / 2, 21 * mm, "All guides: bryantfriend.github.io/learn/study-guides/q2/")
    pdf.linkURL(PUBLIC, (margin, 19 * mm, page_width - margin, 25 * mm), relative=0)
    pdf.showPage()
    pdf.save()
    output = ROOT / "output" / "pdf"
    output.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(GUIDES / PDF_NAME, output / PDF_NAME)


if __name__ == "__main__":
    build(json.loads((GUIDES / "guides.json").read_text(encoding="utf-8")))
