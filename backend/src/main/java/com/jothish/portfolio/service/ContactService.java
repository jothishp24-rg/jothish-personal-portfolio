package com.jothish.portfolio.service;

import com.jothish.portfolio.dto.ContactRequest;
import com.jothish.portfolio.model.ContactMessage;
import com.jothish.portfolio.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;

/** Business logic for contact messages. */
@Service
public class ContactService {

    private final ContactMessageRepository repository;

    public ContactService(ContactMessageRepository repository) {
        this.repository = repository;
    }

    public ContactMessage save(ContactRequest request) {
        ContactMessage entity = new ContactMessage();
        entity.setName(request.name().trim());
        entity.setEmail(request.email().trim());
        entity.setSubject(request.subject().trim());
        entity.setMessage(request.message().trim());
        return repository.save(entity);
    }
}
