package com.examly.springapp.model;

import jakarta.persistence.*;
import lombok.*;
@Entity
@Table(name = "notification_settings")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class NotificationSettings {
     @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;

    private boolean email = true;
    private boolean sms = false;
    private boolean push = false;
}
