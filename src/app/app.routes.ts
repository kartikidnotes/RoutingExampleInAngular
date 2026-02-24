import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Courses } from './courses/courses';
import { CourseDetail } from './course-detail/course-detail';
import { Dashboard } from './dashboard/dashboard';
import { Profile } from './dashboard/profile/profile';
import { Settings } from './dashboard/settings/settings';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
     // Default Route
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // Basic Routing
  { path: 'home', component: Home },
  { path: 'courses', component: Courses },

  // Parameter Routing
  { path: 'courses/:id', component: CourseDetail },

  // Child Routing
  {
    path: 'dashboard',
    component: Dashboard,
    children: [
      { path: 'profile', component: Profile },
      { path: 'settings', component: Settings }
    ]
  },

  // Wildcard Route
  { path: '**', component: NotFound }
];
