import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-full-screen-modal',
  imports: [CommonModule],
  templateUrl: './full-screen-modal.html',
  styleUrl: './full-screen-modal.css',
})
export class FullScreenModal {
 @Input() isOpen: boolean = false;
  @Input() title: string = '';
  @Output() closeModal = new EventEmitter<void>();

  close(): void {
    this.closeModal.emit();
  }
}
