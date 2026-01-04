package com.matrimony.pojos;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Entity
@Getter
@Setter
@ToString(exclude = {"liker","liked"})
public class UserLike {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long userId;

    // Who liked
    @ManyToOne
    @JoinColumn(name = "liker_id")
    private User liker;

    // Whom he liked
    @ManyToOne
    @JoinColumn(name = "liked_id")
    private User liked;
}
