import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './card/card';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Card],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('post-angular');
  posts: Array<{
    id: number;
    title: string;
    content: string;
    imgUrl: string;
    username: string;
  }> = [];

  constructor() {
    this.posts = [
      {
        id: 1,
        title: 'First Post',
        content: 'This is the content of the first post.',
        imgUrl:
          'https://plus.unsplash.com/premium_photo-1768396819768-0805d38cb1fb?fm=jpg&q=60&w=300&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        username: 'user1',
      },
      {
        id: 2,
        title: 'Second Post',
        content: 'This is the content of the second post.',
        imgUrl:
          'https://plus.unsplash.com/premium_photo-1768396819768-0805d38cb1fb?fm=jpg&q=60&w=300&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        username: 'user2',
      },
      {
        id: 3,
        title: 'Third Post',
        content: 'This is the content of the third post.',
        imgUrl:
          'https://plus.unsplash.com/premium_photo-1768396819768-0805d38cb1fb?fm=jpg&q=60&w=300&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        username: 'user3',
      },
    ];
  }
}
