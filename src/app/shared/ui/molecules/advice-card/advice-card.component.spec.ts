import { TestBed } from '@angular/core/testing';
import { AdviceCardComponent } from './advice-card.component';

describe('AdviceCardComponent clipboard feedback', () => {
  const originalClipboard = navigator.clipboard;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdviceCardComponent],
    }).compileComponents();
  });

  afterEach(() => {
    Object.defineProperty(navigator, 'clipboard', { value: originalClipboard, configurable: true });
  });

  function mount() {
    const fixture = TestBed.createComponent(AdviceCardComponent);
    fixture.componentRef.setInput('advice', { id: 1, advice: 'Test advice text' });
    fixture.detectChanges();
    return fixture;
  }

  function clickCopy(fixture: { nativeElement: HTMLElement }): void {
    const button = Array.from(fixture.nativeElement.querySelectorAll('button')).find((b) =>
      (b.textContent ?? '').includes('Copy Text'),
    );
    if (!button) throw new Error('copy button not found');
    button.click();
  }

  it('shows Copied! only after a successful clipboard write', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.resolve() },
      configurable: true,
    });
    const fixture = mount();
    clickCopy(fixture);
    await fixture.whenStable();
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Copied!');
    expect(text).not.toContain('Copy failed');
  });

  it('shows a select-text hint instead of Copied! when the clipboard write fails', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.reject(new Error('NotAllowedError')) },
      configurable: true,
    });
    const fixture = mount();
    clickCopy(fixture);
    await fixture.whenStable();
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).not.toContain('Copied!');
    expect(text).toContain('Copy failed — select text to copy');
  });
});
