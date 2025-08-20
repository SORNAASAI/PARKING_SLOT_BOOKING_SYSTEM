package com.examly.springapp.service;


import org.springframework.stereotype.Service;

import com.examly.springapp.model.NotificationSettings;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.NotificationSettingsRepository;
import com.examly.springapp.repository.UserRepository;
@Service
public class NotificationSettingsService {
    private  NotificationSettingsRepository settingsRepo;
    private  UserRepository userRepository;

    public NotificationSettings getSettings(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return settingsRepo.findByUser(user)
                .orElseGet(() -> {
                    NotificationSettings defaultSettings = new NotificationSettings();
                    defaultSettings.setUser(user);
                    return settingsRepo.save(defaultSettings);
                });
    }

    public NotificationSettings updateSettings(Long userId, NotificationSettings updated) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        NotificationSettings existing = settingsRepo.findByUser(user)
                .orElse(new NotificationSettings(null, user, true, false, false));

        existing.setEmail(updated.isEmail());
        existing.setSms(updated.isSms());
        existing.setPush(updated.isPush());

        return settingsRepo.save(existing);
    }
}
