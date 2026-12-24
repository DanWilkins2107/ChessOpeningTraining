import './LineFeedback.css';

export type LineFeedbackProps = {
  tone: 'idle' | 'right' | 'wrong' | 'revealed';
  text: string;
};

export function LineFeedback({ tone, text }: LineFeedbackProps) {
  return (
    <p className="line-feedback" data-tone={tone} role="status">
      {text}
    </p>
  );
}
