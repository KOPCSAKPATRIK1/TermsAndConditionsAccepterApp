import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loading-modal',
  imports: [CommonModule],
  templateUrl: './loading-modal.html',
  styleUrl: './loading-modal.css',
})
export class LoadingModal {
@Input() isLoading: boolean = false;
  @Input() isSuccess: boolean = false;
  @Input() isError: boolean = false;
  @Input() loadingTitle: string = 'Sending...';
  @Input() loadingMessage: string = 'Please wait.';
  @Input() successTitle: string = '✓ Success!';
  @Input() successMessage: string = 'Operation completed successfully.';
  @Input() errorTitle: string = '✗ Error';
  @Input() errorMessage: string = 'An error occurred. Please try again.';
}
