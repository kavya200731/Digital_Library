
package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.example.demo.Model.Membership;

public interface MembershipRepository
        extends JpaRepository<Membership, Long> {

}
