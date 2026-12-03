package com.jothish.portfolio.repository;

import com.jothish.portfolio.model.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;

/** Gives us save(), findAll() etc. for free. */
public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
}
