package com.matrimony.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/media")
public class MediaController {

    private static final String PROFILE_DIR = "images/profile/";
    private static final String KUNDALI_DIR = "images/kundali/";

    @PostMapping("/upload/profile/{userId}")
    public ResponseEntity<Map<String, String>> uploadProfileImages(
            @PathVariable Long userId,
            @RequestParam("photo1") MultipartFile photo1,
            @RequestParam(value = "photo2", required = false) MultipartFile photo2,
            @RequestParam(value = "photo3", required = false) MultipartFile photo3
    ) throws IOException {

        if (photo1 == null || photo1.isEmpty()) {
            throw new RuntimeException("Photo 1 is mandatory");
        }

        Map<String, String> urls = new HashMap<>();

        urls.put("photo1", saveFile(photo1, PROFILE_DIR, "photo1_" + userId));

        if (photo2 != null && !photo2.isEmpty()) {
            urls.put("photo2", saveFile(photo2, PROFILE_DIR, "photo2_" + userId));
        }

        if (photo3 != null && !photo3.isEmpty()) {
            urls.put("photo3", saveFile(photo3, PROFILE_DIR, "photo3_" + userId));
        }

        return ResponseEntity.ok(urls);
    }


    @PostMapping("/upload/kundali/{userId}")
    public ResponseEntity<Map<String, String>> uploadKundaliImage(
            @PathVariable Long userId,
            @RequestParam("file") MultipartFile file
    ) throws IOException {
        System.out.println("=== KUNDALI UPLOAD HIT ===");
        System.out.println("file null? " + (file == null));
        String url = saveFile(file, KUNDALI_DIR, "kundali_" + userId);
        return ResponseEntity.ok(Map.of("url", url));
    }

    private String saveFile(MultipartFile file, String dir, String prefix)
            throws IOException {

        if (file.isEmpty()) {
            throw new RuntimeException("File is empty");
        }

        File directory = new File(dir);
        if (!directory.exists()) directory.mkdirs();

        String filename =
                prefix + "_" + System.currentTimeMillis() + "_" + file.getOriginalFilename();

        Path path = Paths.get(dir + filename);
        Files.write(path, file.getBytes());

        return "http://localhost:8080/images/"
                + dir.replace("images/", "")
                + filename;
    }
}
