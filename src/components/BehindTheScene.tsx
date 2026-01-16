import { FormInput, SectionHeader } from './index';

interface BehindTheSceneData {
  status: string;
  openDate: string;
  closedDate: string;
  createdBy: string;
  modifiedBy: string;
  supervisedBy: string;
  createdOn: string;
  modifiedOn: string;
  supervisedOn: string;
}

interface BehindTheSceneProps {
  data: BehindTheSceneData;
}

export function BehindTheScene({ data }: BehindTheSceneProps) {
  return (
    <div className="border border-border-grey">
      <SectionHeader title="Behind The Scene" />

      <div className="bg-light-grey p-2">
        <div className="grid grid-cols-3 gap-x-4 gap-y-1">
          {/* Row 1 */}
          <FormInput
            label="Status"
            value={data.status}
            readOnly
            labelWidth="w-20"
          />
          <FormInput
            label="Open Date"
            value={data.openDate}
            readOnly
            labelWidth="w-20"
          />
          <FormInput
            label="Closed Date"
            value={data.closedDate}
            readOnly
            labelWidth="w-24"
          />

          {/* Row 2 */}
          <FormInput
            label="Created By"
            value={data.createdBy}
            readOnly
            labelWidth="w-20"
          />
          <FormInput
            label="Modified By"
            value={data.modifiedBy}
            readOnly
            labelWidth="w-20"
          />
          <FormInput
            label="Supervised By"
            value={data.supervisedBy}
            readOnly
            labelWidth="w-24"
          />

          {/* Row 3 */}
          <FormInput
            label="Created On"
            value={data.createdOn}
            readOnly
            labelWidth="w-20"
          />
          <FormInput
            label="Modified On"
            value={data.modifiedOn}
            readOnly
            labelWidth="w-20"
          />
          <FormInput
            label="Supervised On"
            value={data.supervisedOn}
            readOnly
            labelWidth="w-24"
          />
        </div>
      </div>
    </div>
  );
}
