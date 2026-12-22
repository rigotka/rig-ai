import { Check, ClipboardList, Images, CreditCard } from "lucide-react";

interface StepperProps {
  steps: string[];
  currentStepIndex: number;
}

const stepIcons = [ClipboardList, Images, CreditCard];

export default function Stepper({ steps, currentStepIndex }: StepperProps) {
  return (
    <div className="w-full max-w-2xl">
      <div className="flex items-center">
        {steps.map((step, index) => {
          const active = index === currentStepIndex;
          const completed = index < currentStepIndex;
          const Icon = stepIcons[index];

          return (
            <div key={step} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-2">
                <div
                  className={`
                    flex size-11 items-center justify-center rounded-full
                    border-2 transition-all
                    ${
                      completed
                        ? "border-primary bg-primary text-primary-foreground"
                        : active
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-muted bg-background text-muted-foreground"
                    }
                  `}
                >
                  {completed ? (
                    <Check className="size-5" />
                  ) : (
                    <Icon className="size-5" />
                  )}
                </div>

                <span
                  className={`text-sm ${
                    active || completed
                      ? "font-semibold text-foreground"
                      : "text-muted-foreground"
                  }`}
                >
                  {step}
                </span>
              </div>

              {index !== steps.length - 1 && (
                <div
                  className={`mx-3 mb-6 h-0.5 flex-1 rounded-full ${
                    completed ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
