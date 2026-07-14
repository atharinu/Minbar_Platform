package com.Auther.auther_backend.service.impl;

import com.Auther.auther_backend.entity.User;
import com.Auther.auther_backend.enums.Role;
import com.Auther.auther_backend.enums.Status;
import com.Auther.auther_backend.repository.UserRepo;
import com.Auther.auther_backend.service.ExportService;

import com.Auther.auther_backend.util.ExcelExport;
import com.Auther.auther_backend.util.PdfExporter;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ExportServiceImpl implements ExportService {

    private final UserRepo userRepo;

    @Override
    public byte[] exportUsers(Status status, String format) {

        List<User> users;

        // Filter
        if(status == null) {
            users = userRepo.findAll().stream()
                    .filter(u -> u.getRole() != Role.ADMIN)
                    .collect(Collectors.toList());
        } else {
            users = userRepo.findByStatus(status).stream()
                    .filter(u -> u.getRole() != Role.ADMIN)
                    .collect(Collectors.toList());
        }


        // Excel
        if(format.equalsIgnoreCase("excel")) {
            return ExcelExport.exportUsersToExcel(users);
        }

        // Pdf

        else if(format.equalsIgnoreCase("pdf")) {
            return PdfExporter.exportUsersToPdf(users);
        }

        else {
            throw new RuntimeException("Invalid export format");
        }

    }
}
