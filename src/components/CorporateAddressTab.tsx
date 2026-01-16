import { FormInput, FormSelect, SectionHeader } from './index';
import { countries, regions, wards, districts } from '../data/dummyData';

interface AddressData {
  residentialAddress: string;
  businessAddress: string;
  officeAddress: string;
  mailingAddress: string;
  homeCountryAddress: string;
  address2: string;
  region: string;
  street: string;
  country: string;
  zipCode: string;
  regionSelect: string;
  phoneHome: string;
  ward: string;
  district: string;
  phoneWork: string;
  mobile: string;
  faxNo: string;
  emailId: string;
  landMark: string;
}

interface CorporateAddressTabProps {
  data: AddressData;
  onChange: (field: keyof AddressData, value: string) => void;
}

export function CorporateAddressTab({ data, onChange }: CorporateAddressTabProps) {
  return (
    <div className="bg-content-bg min-h-[300px]">
      <SectionHeader title="Mailing Address" />

      <div className="p-3 space-y-1">
        {/* Full width address fields */}
        <FormInput
          label="Residential Address"
          value={data.residentialAddress}
          onChange={(v) => onChange('residentialAddress', v)}
          labelWidth="w-36"
          inputClassName="w-full"
        />
        <FormInput
          label="Business Address"
          value={data.businessAddress}
          onChange={(v) => onChange('businessAddress', v)}
          labelWidth="w-36"
        />
        <FormInput
          label="Office Address"
          value={data.officeAddress}
          onChange={(v) => onChange('officeAddress', v)}
          labelWidth="w-36"
        />
        <FormInput
          label="Mailing Address"
          value={data.mailingAddress}
          onChange={(v) => onChange('mailingAddress', v)}
          labelWidth="w-36"
          className="font-bold"
        />
        <FormInput
          label="Home Country Address"
          value={data.homeCountryAddress}
          onChange={(v) => onChange('homeCountryAddress', v)}
          labelWidth="w-36"
        />
        <FormInput
          label="Address 2"
          value={data.address2}
          onChange={(v) => onChange('address2', v)}
          labelWidth="w-36"
        />

        {/* Two column layout */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-1 pt-2">
          <FormInput
            label="Region"
            value={data.region}
            onChange={(v) => onChange('region', v)}
            labelWidth="w-36"
          />
          <FormInput
            label="Street"
            value={data.street}
            onChange={(v) => onChange('street', v)}
            labelWidth="w-24"
          />

          <FormSelect
            label="Country"
            value={data.country}
            onChange={(v) => onChange('country', v)}
            options={countries}
            labelWidth="w-36"
          />
          <FormInput
            label="Zip Code"
            value={data.zipCode}
            onChange={(v) => onChange('zipCode', v)}
            labelWidth="w-24"
          />

          <FormSelect
            label="Region"
            value={data.regionSelect}
            onChange={(v) => onChange('regionSelect', v)}
            options={regions}
            labelWidth="w-36"
          />
          <FormInput
            label="Phone(Home)"
            value={data.phoneHome}
            onChange={(v) => onChange('phoneHome', v)}
            labelWidth="w-24"
          />

          <FormSelect
            label="Ward"
            value={data.ward}
            onChange={(v) => onChange('ward', v)}
            options={wards}
            labelWidth="w-36"
          />
          <div className="flex gap-2">
            <FormSelect
              label="District"
              value={data.district}
              onChange={(v) => onChange('district', v)}
              options={districts}
              labelWidth="w-24"
              className="flex-1"
            />
          </div>

          <FormInput
            label="Phone(Work)"
            value={data.phoneWork}
            onChange={(v) => onChange('phoneWork', v)}
            labelWidth="w-36"
          />
          <FormInput
            label="Mobile"
            value={data.mobile}
            onChange={(v) => onChange('mobile', v)}
            labelWidth="w-24"
          />

          <FormInput
            label="Fax No"
            value={data.faxNo}
            onChange={(v) => onChange('faxNo', v)}
            labelWidth="w-36"
          />
          <FormInput
            label="Email ID"
            value={data.emailId}
            onChange={(v) => onChange('emailId', v)}
            labelWidth="w-24"
          />

          <FormInput
            label="Land Mark"
            value={data.landMark}
            onChange={(v) => onChange('landMark', v)}
            labelWidth="w-36"
          />
        </div>
      </div>
    </div>
  );
}
