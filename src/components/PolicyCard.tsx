import { useMemo } from "react";
import { usePolicyStore } from "../store/policyContext";
import {
  formatExcess,
  formatPolicyDate,
  getDestinationName,
  getPlanLabel,
  isAnnualPolicy,
} from "../utils/policy";
import { ExternalLinkIcon } from "./ExternalLinkIcon";

interface PolicyCardProps {
  policyNumber: string;
}

const linkClassName =
  "inline-flex items-center gap-1.5 text-light-grey underline underline-offset-2 hover:text-light-grey rounded-sm";

const buttonClassName =
  "w-full min-w-[180px] rounded-full border-2 border-primary px-6 py-2.5 text-center text-sm font-semibold text-primary transition-colors ";

export function PolicyCard({ policyNumber }: PolicyCardProps) {
  const { policies } = usePolicyStore();

  const policy = useMemo(
    () => policies.find((item) => item.policyNumber === policyNumber),
    [policies, policyNumber],
  );

  if (!policy) {
    return null;
  }

  const annual = isAnnualPolicy(policy);
  const destination = getDestinationName(policy);
  const planLabel = getPlanLabel(policy);
  const excess = formatExcess(policy.excess);
  const startDate = formatPolicyDate(policy.policyStart);
  const endDate = formatPolicyDate(policy.policyEnd);

  return (
    <article className="rounded-2xl bg-white px-6 py-6 shadow-sm sm:px-8 sm:py-7">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-xl sm:text-2xl">
            <span className="font-bold text-primary">Policy number: </span>
            <span className="font-normal text-secondary">
              {policy.policyNumber}
            </span>
          </h2>

          <div className="mt-5 grid gap-6 sm:grid-cols-2 sm:gap-x-10">
            <dl className="space-y-3 text-sm sm:text-base">
              <div>
                <dt className="inline font-bold text-secondary">
                  Destination:{" "}
                </dt>
                <dd className="inline text-gray-900">{destination}</dd>
              </div>

              {annual ? (
                <>
                  <div>
                    <dt className="inline font-bold text-secondary">
                      Policy start date:{" "}
                    </dt>
                    <dd className="inline text-gray-900">{startDate}</dd>
                  </div>
                  <div>
                    <dt className="inline font-bold text-secondary">
                      Maximum trip duration:{" "}
                    </dt>
                    <dd className="inline text-gray-900">
                      Up to {policy.maxTripDuration} days
                    </dd>
                  </div>
                </>
              ) : (
                <div>
                  <dt className="inline font-bold text-secondary">
                    Travel date:{" "}
                  </dt>
                  <dd className="inline text-gray-900">
                    {startDate} - {endDate}
                  </dd>
                </div>
              )}
            </dl>

            <dl className="space-y-3 text-sm sm:text-base">
              <div>
                <dt className="inline font-bold text-secondary">Plan: </dt>
                <dd className="inline text-gray-900">{planLabel}</dd>
              </div>
              <div>
                <dt className="inline font-bold text-secondary">Excess: </dt>
                <dd className="inline text-gray-900">{excess}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            <a
              href="#"
              className={linkClassName}
              aria-label={`View PDS for policy ${policy.policyNumber}`}
              onClick={(event) => event.preventDefault()}
            >
              <ExternalLinkIcon />
              View PDS
            </a>
            <a
              href="#"
              className={linkClassName}
              aria-label={`View certificate of insurance for policy ${policy.policyNumber}`}
              onClick={(event) => event.preventDefault()}
            >
              <ExternalLinkIcon />
              Certificate of Insurance
            </a>
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-3 lg:items-stretch">
          <button
            type="button"
            className={`${buttonClassName} bg-claim hover:bg-claim-dark cursor-pointer`}
          >
            Make a claim
          </button>
          <button
            type="button"
            className={`${buttonClassName} bg-white hover:bg-gray-50 cursor-pointer`}
          >
            Manage my policy
          </button>
        </div>
      </div>
    </article>
  );
}
