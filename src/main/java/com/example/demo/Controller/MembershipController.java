
package com.example.demo.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.demo.Model.Membership;
import com.example.demo.Repository.MembershipRepository;

@RestController
@RequestMapping("/api/library-memberships")
@CrossOrigin("*")
public class MembershipController {

    @Autowired
    private MembershipRepository repository;

    @PostMapping
    public Membership addMembership(@RequestBody Membership membership) {
        return repository.save(membership);
    }

    @GetMapping
    public List<Membership> getAllMemberships() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public Membership getMembershipById(@PathVariable Long id) {
        return repository.findById(id).orElse(null);
    }

    @PutMapping("/{id}")
    public Membership updateMembership(
            @PathVariable Long id,
            @RequestBody Membership membership) {

        membership.setMembershipId(id);
        return repository.save(membership);
    }

    @DeleteMapping("/{id}")
    public String deleteMembership(@PathVariable Long id) {
        repository.deleteById(id);
        return "Membership deleted successfully";
    }
}
