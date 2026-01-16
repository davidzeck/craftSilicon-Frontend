import { FormInput, FormSelect, SectionHeader } from './index';
import { lineOfBusiness, identificationTypes, relationshipManagers, dateOptions } from '../data/dummyData';

interface CorporateDetailsData {
  companyName: string;
  lineOfBusiness: string;
  lineOfBusinessMoreInfo: string;
  natureOfBusiness: string;
  identificationType: string;
  registrationNo: string;
  dateOfRegistration: string;
  registeredAt: string;
  registeredOffice: string;
  businessStartedYear: string;
  noOfEmployees: string;
  comments: string;
  webSite: string;
  openedBy: string;
  relationshipManager: string;
  openedOn: string;
  tinNumber: string;
}

interface CorporateDetailsTabProps {
  data: CorporateDetailsData;
  onChange: (field: keyof CorporateDetailsData, value: string) => void;
}

export function CorporateDetailsTab({ data, onChange }: CorporateDetailsTabProps) {
  return (
    <div className="bg-content-bg min-h-[300px]">
      <SectionHeader title="Corporate Details" />

      <div className="p-3 space-y-1">
        {/* Company Name and Line of Business row */}
        <div className="grid grid-cols-2 gap-x-8">
          <FormInput
            label="Company Name"
            value={data.companyName}
            onChange={(v) => onChange('companyName', v)}
            labelWidth="w-40"
          />
          <FormSelect
            label="Line Of Business"
            value={data.lineOfBusiness}
            onChange={(v) => onChange('lineOfBusiness', v)}
            options={lineOfBusiness}
            labelWidth="w-32"
          />
        </div>

        <FormInput
          label="Line Of Business More Info"
          value={data.lineOfBusinessMoreInfo}
          onChange={(v) => onChange('lineOfBusinessMoreInfo', v)}
          labelWidth="w-40"
        />

        <FormInput
          label="Nature Of Business"
          value={data.natureOfBusiness}
          onChange={(v) => onChange('natureOfBusiness', v)}
          labelWidth="w-40"
        />

        {/* Identification Type row */}
        <div className="grid grid-cols-2 gap-x-8">
          <FormSelect
            label="Identification Type"
            value={data.identificationType}
            onChange={(v) => onChange('identificationType', v)}
            options={identificationTypes}
            labelWidth="w-40"
          />
          <div></div>
        </div>

        {/* Registration No and Date of Registration row */}
        <div className="grid grid-cols-2 gap-x-8">
          <FormInput
            label="Registration No."
            value={data.registrationNo}
            onChange={(v) => onChange('registrationNo', v)}
            labelWidth="w-40"
          />
          <FormSelect
            label="Date Of Registration"
            value={data.dateOfRegistration}
            onChange={(v) => onChange('dateOfRegistration', v)}
            options={dateOptions}
            labelWidth="w-32"
          />
        </div>

        {/* Registered At and Registered Office row */}
        <div className="grid grid-cols-2 gap-x-8">
          <FormInput
            label="Registered At"
            value={data.registeredAt}
            onChange={(v) => onChange('registeredAt', v)}
            labelWidth="w-40"
          />
          <FormInput
            label="Registered Office"
            value={data.registeredOffice}
            onChange={(v) => onChange('registeredOffice', v)}
            labelWidth="w-32"
          />
        </div>

        <FormInput
          label="Business Started Year"
          value={data.businessStartedYear}
          onChange={(v) => onChange('businessStartedYear', v)}
          labelWidth="w-40"
        />

        <FormInput
          label="No Of Employees / Members"
          value={data.noOfEmployees}
          onChange={(v) => onChange('noOfEmployees', v)}
          labelWidth="w-40"
        />

        <FormInput
          label="Comments"
          value={data.comments}
          onChange={(v) => onChange('comments', v)}
          labelWidth="w-40"
        />

        <FormInput
          label="WebSite"
          value={data.webSite}
          onChange={(v) => onChange('webSite', v)}
          labelWidth="w-40"
        />

        {/* Opened By row */}
        <div className="grid grid-cols-2 gap-x-8">
          <FormInput
            label="Opened By"
            value={data.openedBy}
            onChange={(v) => onChange('openedBy', v)}
            hasSearch
            labelWidth="w-40"
          />
          <div></div>
        </div>

        {/* Relationship Manager and Opened On row */}
        <div className="grid grid-cols-2 gap-x-8">
          <FormSelect
            label="Relationship Manager"
            value={data.relationshipManager}
            onChange={(v) => onChange('relationshipManager', v)}
            options={relationshipManagers}
            labelWidth="w-40"
          />
          <FormSelect
            label="Opened On"
            value={data.openedOn}
            onChange={(v) => onChange('openedOn', v)}
            options={dateOptions}
            labelWidth="w-32"
          />
        </div>

        <FormInput
          label="TIN Number"
          value={data.tinNumber}
          onChange={(v) => onChange('tinNumber', v)}
          labelWidth="w-40"
        />
      </div>
    </div>
  );
}
