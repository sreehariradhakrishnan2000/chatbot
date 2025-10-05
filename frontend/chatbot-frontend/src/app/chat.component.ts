import { Component } from '@angular/core';
import { ChatService } from './chat.service';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent {
  messages: Message[] = [];
  newMessage: string = '';

  constructor(private chatService: ChatService) { }

  sendMessage() {
    if (this.newMessage.trim()) {
      this.messages.push({ text: this.newMessage, sender: 'user' });
      this.chatService.sendMessage(this.newMessage).subscribe(response => {
        this.messages.push({ text: response.reply, sender: 'bot' });
      });
      this.newMessage = '';
    }
  }
}
