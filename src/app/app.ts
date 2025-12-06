import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
selector: 'app-root',
imports: [RouterOutlet],
templateUrl: './app.html',
styleUrl: './app.css'
})
export class AppComponent {
head1 = "PERSONAL INFORMATION:";
name = "Kisha Naysa E. Macario";
age = 18;
gender = "Female";
date_of_birth = "September 29,2006";
place_of_birth = "Bauko, Mountain Province";
contact_num = "09125269881";
address = "Morning Star, Lower Lourdes Sub.";


head2 = "EDUCATION:";
college = "June 2025 - Present <br> Bachelor of Science in Computer Science <br> University of Baguio <br> Baguio City";
highSchool = "May 2024 <br> Guinzadan National HighSchool <br> Guinzadan, Bauko Mountain Province ";
elementary = "March 2018 <br> Banao Elementary School <br> Banao, Bauko Mountain Province";

head3 = "AWARDS AND RECOGNITION:";
champ = "District Radio Broadcasting English <br> Bauko Central School <br> Poblacion Bauko, Mountain Province <br> March 23, 2024 ";
first = "Division Radio Broadcasting English <br> Bontoc Central School <br> Bontoc, Mountain Province <br> April 8, 2024";
second = "District Science Quiz Bee <br> Abatan Bauko, Mountain Province <br> October, 2019 ";

head4 = "SKILLS & TALENTS:";
skills = "make up(beauty skills), problem solving";
talents = "Painting, Dancing";
}
 