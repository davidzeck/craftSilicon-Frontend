import { FormInput, FormSelect } from './index';
import { clientTypes, segmentTypes, subSegmentTypes } from '../data/dummyData';

interface ClientMasterHeaderProps {
  clientId: string;
  setClientId: (value: string) => void;
  applicationId: string;
  setApplicationId: (value: string) => void;
  clientName: string;
  setClientName: (value: string) => void;
  baseId: string;
  setBaseId: (value: string) => void;
  clientType: string;
  setClientType: (value: string) => void;
  segmentType: string;
  setSegmentType: (value: string) => void;
  subSegmentType: string;
  setSubSegmentType: (value: string) => void;
  clientClassification: string;
  setClientClassification: (value: string) => void;
}

export function ClientMasterHeader({
  clientId,
  setClientId,
  applicationId,
  setApplicationId,
  clientName,
  setClientName,
  baseId,
  setBaseId,
  clientType,
  setClientType,
  segmentType,
  setSegmentType,
  subSegmentType,
  setSubSegmentType,
  clientClassification,
  setClientClassification,
}: ClientMasterHeaderProps) {
  return (
    <div className="bg-light-grey border border-border-grey">
      <div className="grid grid-cols-2 gap-x-6 p-2">
        {/* Left Column */}
        <div className="space-y-1">
          {/* Client ID row */}
          <FormInput
            label="Client ID"
            value={clientId}
            onChange={setClientId}
            hasSearch
            labelWidth="w-24"
          />

          {/* Empty rows for alignment with right side */}
          <div className="h-[22px]"></div>
          <div className="h-[22px]"></div>

          {/* Application ID row */}
          <FormInput
            label="Application ID"
            value={applicationId}
            onChange={setApplicationId}
            hasSearch
            labelWidth="w-24"
          />

          {/* Client Name row */}
          <FormInput
            label="Client Name"
            value={clientName}
            onChange={setClientName}
            labelWidth="w-24"
          />

          {/* Base ID row */}
          <div className="flex items-center gap-2">
            <FormInput
              label="Base ID"
              value={baseId}
              onChange={setBaseId}
              hasSearch
              labelWidth="w-24"
              className="flex-1"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-1">
          {/* Client Type row */}
          <FormSelect
            label="Client Type"
            value={clientType}
            onChange={setClientType}
            options={clientTypes}
            labelWidth="w-32"
          />

          {/* Segment Type row */}
          <FormSelect
            label="Segment Type"
            value={segmentType}
            onChange={setSegmentType}
            options={segmentTypes}
            labelWidth="w-32"
          />

          {/* Sub-Segment Type row */}
          <FormSelect
            label="Sub-Segment Type"
            value={subSegmentType}
            onChange={setSubSegmentType}
            options={subSegmentTypes}
            labelWidth="w-32"
          />

          {/* Client Classification row */}
          <FormInput
            label="Client Classification"
            value={clientClassification}
            onChange={setClientClassification}
            labelWidth="w-32"
          />

          {/* Empty row for alignment */}
          <div className="h-[22px]"></div>

          {/* Navigation arrows row */}
          <div className="flex justify-end gap-2 pr-4">
            <button className="w-6 h-6 flex items-center justify-center bg-gradient-to-b from-green-400 to-green-500 rounded-full border border-green-600 shadow-sm">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-6 h-6 flex items-center justify-center bg-gradient-to-b from-green-400 to-green-500 rounded-full border border-green-600 shadow-sm">
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
