import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-courses',
  standalone:true,
  imports: [RouterLink,CommonModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {


  courses = [
    { id: 101, name: 'Angular 19' },
    { id: 102, name: 'React JS' },
    { id: 103, name: 'Java Spring Boot' }
  ];
}
