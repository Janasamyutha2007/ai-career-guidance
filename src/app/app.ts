import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  step = 1;

  resume = '';
  github = '';
  linkedin = '';
  role = '';
  time = 2;

  loading = false;
  progress = 0;
  error = '';

  days: any[] = [];

  constructor(private http: HttpClient) { }

  nextStep() {
    this.step = 2;
  }

  generateRoadmap() {

    if (!this.resume || !this.role) {
      this.error = "Resume and Role required";
      return;
    }

    this.step = 3;
    this.loading = true;
    this.progress = 20;

    this.http.post<any>('http://localhost:3000/analyze', {
      resume: this.resume,
      github: this.github,
      linkedin: this.linkedin,
      role: this.role,
      time: this.time
    }).subscribe(res => {

      this.progress = 70;

      this.parseRoadmap(res.result);

      this.loading = false;
      this.progress = 100;

    });
  }

  parseRoadmap(text: string) {

    const blocks = text.split("DAY_").slice(1);

    this.days = blocks.map(b => {

      const lines = b.split("\n");

      const day = lines[0].replace(":", "").trim();

      let current = "";
      const tech: string[] = [];
      const career: string[] = [];
      const personal: string[] = [];

      lines.forEach(l => {
        if (l.includes("TECHNICAL")) current = "tech";
        if (l.includes("CAREER")) current = "career";
        if (l.includes("PERSONAL")) current = "personal";

        if (l.startsWith("-")) {
          if (current === "tech") tech.push(l.replace("-", "").trim());
          if (current === "career") career.push(l.replace("-", "").trim());
          if (current === "personal") personal.push(l.replace("-", "").trim());
        }
      });

      return { day, technical: tech, career, personal };
    });
  }

  reset() {
    location.reload();
  }
}
