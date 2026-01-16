import { FormCheckbox, SectionHeader } from './index';

interface SpecialOffersData {
  canSendGreetings: boolean;
  canSendAssociateSpecialOffer: boolean;
  canSendOurSpecialOffers: boolean;
  statementOnline: boolean;
  mobileAlert: boolean;
}

interface SpecialOffersTabProps {
  data: SpecialOffersData;
  onChange: (field: keyof SpecialOffersData, value: boolean) => void;
}

export function SpecialOffersTab({ data, onChange }: SpecialOffersTabProps) {
  return (
    <div className="bg-content-bg min-h-[300px]">
      <SectionHeader title="Special Offers" />

      <div className="p-6 flex flex-col items-center space-y-2">
        <FormCheckbox
          label="Can Send Greetings"
          checked={data.canSendGreetings}
          onChange={(v) => onChange('canSendGreetings', v)}
        />
        <FormCheckbox
          label="Can Send Associate Special Offer"
          checked={data.canSendAssociateSpecialOffer}
          onChange={(v) => onChange('canSendAssociateSpecialOffer', v)}
        />
        <FormCheckbox
          label="Can Send Our Special Offers"
          checked={data.canSendOurSpecialOffers}
          onChange={(v) => onChange('canSendOurSpecialOffers', v)}
        />
        <FormCheckbox
          label="Statement Online"
          checked={data.statementOnline}
          onChange={(v) => onChange('statementOnline', v)}
        />
        <FormCheckbox
          label="Mobile Alert"
          checked={data.mobileAlert}
          onChange={(v) => onChange('mobileAlert', v)}
        />
      </div>
    </div>
  );
}
