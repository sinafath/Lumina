import { Fragment } from 'react';

type ProgressStepsProps = {
  steps: string[];
  currentStep: number;
};

function ProgressSteps({
  steps,
  currentStep,
}: ProgressStepsProps) {
  return (
    <div className="mt-4 flex w-full px-3 flex-col items-center gap-1 lg:mx-auto lg:mt-5 lg:w-fit lg:gap-3">
      <div className="flex w-full items-center lg:w-fit">
        {steps.map((step, index) => (
          <div className="contents" key={`${step}-${index}`}>
            <div
              aria-current={index === currentStep ? "step" : undefined}
              data-current={index === currentStep ? true : undefined}
              className={`flex h-7.5 w-7.5 shrink-0 items-center justify-center rounded-md lg:rounded-lg lg:h-10 lg:w-10 ${
                index === currentStep
                  ? "bg-white border-2 border-gray-900 ring-2 ring-gray-900"
                  : "bg-gray-200"
              }`}
            >
              {index < currentStep ? (
                <svg
                  className="h-7.5 w-7.5 lg:h-10 lg:w-10"
                  viewBox="0 0 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M26.0868 13.2343L18.2256 24.8384L13.7336 20.7209"
                    stroke="#333333"
                    strokeWidth="3"
                  />
                </svg>
              ) : (
                <p className="text-lg font-bold text-gray-900">{index + 1}</p>
              )}
            </div>
            {index < steps.length - 1 && (
              <div className="h-1 flex-1 border-b-2 border-b-white lg:w-41.25 lg:flex-none" />
            )}
          </div>
        ))}
      </div>
      <div className="flex w-full items-center lg:w-fit">
        {steps.map((step, index) => (
          <Fragment key={`${step}-${index}`}>
            <div className="flex w-7.5 shrink-0 justify-center lg:w-10 ">
              <p className="w-max text-sm text-gray-300 lg:text-lg">{step}</p>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 lg:w-41.25  lg:flex-none" />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export default ProgressSteps