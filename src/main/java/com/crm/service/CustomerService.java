package com.crm.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.crm.entity.Customer;
import com.crm.repository.CustomerRepository;

@Service
public class CustomerService {
	
	@Autowired
    private CustomerRepository customerRepository;
	
	public Customer saveCustomer(Customer customer) {

        return customerRepository.save(customer);
    }
	
	public List<Customer> getAllCustomers() {

        return customerRepository.findAll();
    }
	public Optional<Customer> getCustomerById(Long id) {

        return customerRepository.findById(id);
    }
	public Customer updateCustomer(
            Long id,
            Customer customer) {

        Customer existingCustomer =
                customerRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException("Customer Not Found"));

        existingCustomer.setFirstName(
                customer.getFirstName());

        existingCustomer.setLastName(
                customer.getLastName());

        existingCustomer.setEmail(
                customer.getEmail());

        return customerRepository.save(existingCustomer);
    }
	public void deleteCustomer(Long id) {

        customerRepository.deleteById(id);
    }

}
