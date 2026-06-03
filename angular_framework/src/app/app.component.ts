import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'angular_framework';

  header = "Megan's Message Board";

  userInput: string = '';

  displayedMessage: string = 'Hello World!';

  //function to run when button is clicked
  displayMessage(): void {
    //only update if user typed something
    if(this.userInput.trim() !== '') {
      this.displayedMessage = this.userInput;
      this.userInput = '';
    }
  }

}
