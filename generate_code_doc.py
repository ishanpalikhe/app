from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Preformatted
from reportlab.lib.enums import TA_LEFT, TA_CENTER
import os

# Create PDF
pdf_path = "/app/AquaTrack_Application_Code.pdf"
doc = SimpleDocTemplate(pdf_path, pagesize=A4, topMargin=0.5*inch, bottomMargin=0.5*inch)
story = []

# Styles
styles = getSampleStyleSheet()
title_style = ParagraphStyle('CustomTitle', parent=styles['Heading1'], fontSize=24, textColor='#1e88e5', spaceAfter=30, alignment=TA_CENTER)
heading_style = ParagraphStyle('CustomHeading', parent=styles['Heading2'], fontSize=16, textColor='#0d47a1', spaceAfter=12, spaceBefore=12)
file_style = ParagraphStyle('FileStyle', parent=styles['Normal'], fontSize=10, textColor='#1e88e5', fontName='Courier-Bold', spaceAfter=6, spaceBefore=12)
code_style = ParagraphStyle('CodeStyle', parent=styles['Code'], fontSize=7, fontName='Courier', leftIndent=0, rightIndent=0)

# Title page
story.append(Paragraph("AquaTrack Water Usage Dashboard", title_style))
story.append(Paragraph("Complete Application Code", heading_style))
story.append(Spacer(1, 0.5*inch))

# Table of contents
story.append(Paragraph("Table of Contents", heading_style))
toc_items = [
    "1. Configuration - index.css, tailwind.config.js",
    "2. Main Application - App.js",
    "3. Pages - Dashboard.jsx, Account.jsx, Bills.jsx, HouseholdDetails.jsx",
    "4. Components - Layout.jsx, NotificationPanel.jsx",
    "5. Charts - WaterUsageChart.jsx, UsageComparisonChart.jsx, HouseholdUsageChart.jsx, HouseholdUsageTrendChart.jsx",
    "6. Data - mockData.js"
]
for item in toc_items:
    story.append(Paragraph(item, styles['Normal']))
    story.append(Spacer(1, 6))

story.append(PageBreak())

# File list
files = [
    ("/app/frontend/src/index.css", "Configuration - Design System & Styling"),
    ("/app/frontend/tailwind.config.js", "Configuration - Tailwind Config"),
    ("/app/frontend/src/App.js", "Main Application Entry Point"),
    ("/app/frontend/src/pages/Dashboard.jsx", "Page - Dashboard"),
    ("/app/frontend/src/pages/Account.jsx", "Page - Account Settings"),
    ("/app/frontend/src/pages/Bills.jsx", "Page - Bills Management"),
    ("/app/frontend/src/pages/HouseholdDetails.jsx", "Page - Household Details"),
    ("/app/frontend/src/components/Layout.jsx", "Component - Layout & Navigation"),
    ("/app/frontend/src/components/NotificationPanel.jsx", "Component - Notifications"),
    ("/app/frontend/src/components/charts/WaterUsageChart.jsx", "Chart - Water Usage Trend"),
    ("/app/frontend/src/components/charts/UsageComparisonChart.jsx", "Chart - Usage Comparison"),
    ("/app/frontend/src/components/charts/HouseholdUsageChart.jsx", "Chart - Household Distribution"),
    ("/app/frontend/src/components/charts/HouseholdUsageTrendChart.jsx", "Chart - Household Trend"),
    ("/app/frontend/src/lib/mockData.js", "Data - Mock Data System"),
]

for file_path, description in files:
    if os.path.exists(file_path):
        # Add section heading
        story.append(Paragraph(description, heading_style))
        story.append(Paragraph(f"<b>File:</b> {file_path}", file_style))
        
        # Read and add file content
        with open(file_path, 'r', encoding='utf-8') as f:
            content = f.read()
            # Split content into smaller chunks to avoid memory issues
            lines = content.split('\n')
            chunk_size = 80
            for i in range(0, len(lines), chunk_size):
                chunk = '\n'.join(lines[i:i+chunk_size])
                story.append(Preformatted(chunk, code_style))
        
        story.append(PageBreak())

# Build PDF
doc.build(story)
print(f"PDF created successfully: {pdf_path}")
