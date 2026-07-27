import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = "Angular Lists";

  // 1. Programming Languages
  languages = ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "React", "Node.js", "Express.js", "MongoDB", "Bootstrap"];

  // 2. Countries
  countries = ["India", "Canada", "Australia", "Germany", "Japan", "Brazil", "France", "Italy", "Singapore", "United Kingdom"];

  // 3. IT Companies
  companies = ["Google", "Microsoft", "Apple", "Amazon", "Meta", "Netflix", "Tesla", "Adobe", "Oracle", "IBM"];

  // 4. Car Brands
  cars = ["BMW", "Mercedes", "Audi", "Toyota", "Honda", "Hyundai", "Mahindra", "Tata", "Kia", "Skoda"];

  // 5. Mobile Brands
  mobiles = ["Apple", "Samsung", "OnePlus", "Google Pixel", "Xiaomi", "Realme", "Vivo", "Oppo", "Nothing", "Motorola"];



// 2 

employees = [
  {
    empId: 101,
    name: "Rahul Sharma",
    department: "Frontend",
    salary: 45000,
    city: "Pune"
  },
  {
    empId: 102,
    name: "Sneha Patil",
    department: "Backend",
    salary: 55000,
    city: "Mumbai"
  },
  {
    empId: 103,
    name: "Amit Verma",
    department: "Testing",
    salary: 40000,
    city: "Hyderabad"
  },
  {
    empId: 104,
    name: "Priya Singh",
    department: "UI/UX",
    salary: 50000,
    city: "Bengaluru"
  },
  {
    empId: 105,
    name: "Rohit Joshi",
    department: "DevOps",
    salary: 65000,
    city: "Delhi"
  }
];

// 3

books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Help",
    price: 599
  },
  {
    id: 2,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    price: 399
  },
  {
    id: 3,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    price: 899
  },
  {
    id: 4,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    category: "Finance",
    price: 499
  },
  {
    id: 5,
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Motivation",
    price: 450
  }
];

// 4

courses = [
  {
    name: "Angular",
    trainer: "John Smith",
    duration: "3 Months",
    level: "Advanced"
  },
  {
    name: "React",
    trainer: "David Lee",
    duration: "2 Months",
    level: "Intermediate"
  },
  {
    name: "Node.js",
    trainer: "Robert King",
    duration: "2.5 Months",
    level: "Intermediate"
  },
  {
    name: "MongoDB",
    trainer: "Sophia Brown",
    duration: "1 Month",
    level: "Beginner"
  },
  {
    name: "TypeScript",
    trainer: "Emma Wilson",
    duration: "1.5 Months",
    level: "Advanced"
  }
];


// 5

//

products = [
  { name: "Laptop", brand: "Dell", price: "₹55,000", status: "In Stock" },
  { name: "Mobile", brand: "Samsung", price: "₹25,000", status: "In Stock" },
  { name: "Headphones", brand: "Sony", price: "₹4,000", status: "Limited" },
  { name: "Keyboard", brand: "Logitech", price: "₹2,000", status: "In Stock" },
  { name: "Mouse", brand: "HP", price: "₹900", status: "Out of Stock" }
];

}






















/*
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {

  title = "I Love Angular";

  skill = ["HTML", "CSS", "JavaScript", "TypeScript", "Angular", "React", "Node.js", "Express.js", "MongoDB", "Bootstrap"];
}

*/




















