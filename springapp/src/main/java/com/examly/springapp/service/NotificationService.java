package com.examly.springapp.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Notification;
import com.examly.springapp.model.User;
import com.examly.springapp.repository.NotificationRepository;
import com.examly.springapp.repository.UserRepository;
@Service
public class NotificationService {
     @Autowired
    private NotificationRepository notificationRepo;

    @Autowired
    private UserRepository userRepo;

    public Notification sendNotification(Long userId, String message, String type, Long entityId) {
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found with id " + userId));

        Notification notif = new Notification();
        notif.setUser(user);
        notif.setMessage(message);
        notif.setType(type);
        notif.setEntityId(entityId);

        return notificationRepo.save(notif);
    }

    public List<Notification> getUserNotifications(Long userId) {
        return notificationRepo.findByUser_IdOrderByCreatedAtDesc(userId);
    }

    public long countUnread(Long userId) {
        return notificationRepo.countByUser_IdAndReadFalse(userId);
    }

    public Notification markAsRead(Long id) {
        Notification notif = notificationRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Notification not found"));
        notif.setRead(true);
        return notificationRepo.save(notif);
    }

    public void deleteNotification(Long id) {
        notificationRepo.deleteById(id);
    }
}
