package com.Auther.auther_backend.util;

import com.Auther.auther_backend.entity.User;
import com.lowagie.text.*;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;

import java.io.ByteArrayOutputStream;
import java.util.List;

public class PdfExporter {

    private static String safe(String value) {
        return value != null ? value : "";
    }

    public static byte[] exportUsersToPdf(List<User> users) {
        try {
            ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
            Document document = new Document(PageSize.A4.rotate());
            PdfWriter.getInstance(document, outputStream);
            document.open();

            Font titleFont = new Font(Font.HELVETICA, 16, Font.BOLD);
            Paragraph title = new Paragraph("Users Report", titleFont);
            title.setAlignment(Paragraph.ALIGN_CENTER);
            document.add(title);
            document.add(new Paragraph(" "));

            PdfPTable table = new PdfPTable(6);
            table.setWidthPercentage(100);

            table.addCell("ID");
            table.addCell("Full Name");
            table.addCell("University");
            table.addCell("Phone");
            table.addCell("Email");
            table.addCell("Status");

            for (User user : users) {
                table.addCell(String.valueOf(user.getId()));
                table.addCell(safe(user.getFirstName()) + " " + safe(user.getLastName()));
                table.addCell(safe(user.getNameOfUniversity()));
                table.addCell(safe(user.getPhone()));
                table.addCell(safe(user.getEmail()));
                table.addCell(user.getStatus() != null ? user.getStatus().name() : "");
            }

            document.add(table);
            document.close();
            return outputStream.toByteArray();

        } catch (Exception e) {
            throw new RuntimeException("Error creating PDF file", e);
        }
    }
}
