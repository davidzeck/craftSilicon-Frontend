import { useState } from 'react';
import {
  ClientMasterHeader,
  TabNavigation,
  CorporateAddressTab,
  CorporateDetailsTab,
  SpecialOffersTab,
  DirectorsDetailsTab,
  ActionPanel,
  BehindTheScene,
} from '../components';

const tabs = [
  { id: 'corporate', label: 'Corporate' },
  { id: 'address', label: 'Address' },
  { id: 'special', label: 'SpecialOffers' },
  { id: 'directors', label: "Directors' Details" },
];

export function ClientMaster() {
  const [activeTab, setActiveTab] = useState('corporate');

  // Header state
  const [clientId, setClientId] = useState('');
  const [applicationId, setApplicationId] = useState('');
  const [clientName, setClientName] = useState('');
  const [baseId, setBaseId] = useState('');
  const [clientType, setClientType] = useState('enterprises');
  const [segmentType, setSegmentType] = useState('corporate');
  const [subSegmentType, setSubSegmentType] = useState('public_limited');
  const [clientClassification, setClientClassification] = useState('');

  // Address tab state
  const [addressData, setAddressData] = useState({
    residentialAddress: '',
    businessAddress: '',
    officeAddress: '',
    mailingAddress: '',
    homeCountryAddress: '',
    address2: '',
    region: '',
    street: '',
    country: 'tanzania',
    zipCode: '',
    regionSelect: 'arusha',
    phoneHome: '',
    ward: 'bomambuzi',
    district: 'hai',
    phoneWork: '',
    mobile: '',
    faxNo: '',
    emailId: '',
    landMark: '',
  });

  // Corporate details tab state
  const [corporateData, setCorporateData] = useState({
    companyName: '',
    lineOfBusiness: 'proprietary',
    lineOfBusinessMoreInfo: '',
    natureOfBusiness: '',
    identificationType: '',
    registrationNo: '',
    dateOfRegistration: '',
    registeredAt: '',
    registeredOffice: '',
    businessStartedYear: '',
    noOfEmployees: '',
    comments: '',
    webSite: '',
    openedBy: '',
    relationshipManager: '',
    openedOn: '',
    tinNumber: '',
  });

  // Special offers tab state
  const [specialOffersData, setSpecialOffersData] = useState({
    canSendGreetings: false,
    canSendAssociateSpecialOffer: false,
    canSendOurSpecialOffers: false,
    statementOnline: false,
    mobileAlert: false,
  });

  // Directors data
  const [directors] = useState<{ clientName: string; relation: string; sharePercent: string }[]>([]);

  // Behind the scene data
  const behindTheSceneData = {
    status: '',
    openDate: '',
    closedDate: '',
    createdBy: '',
    modifiedBy: '',
    supervisedBy: '',
    createdOn: '',
    modifiedOn: '',
    supervisedOn: '',
  };

  const handleAddressChange = (field: keyof typeof addressData, value: string) => {
    setAddressData((prev) => ({ ...prev, [field]: value }));
  };

  const handleCorporateChange = (field: keyof typeof corporateData, value: string) => {
    setCorporateData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSpecialOffersChange = (field: keyof typeof specialOffersData, value: boolean) => {
    setSpecialOffersData((prev) => ({ ...prev, [field]: value }));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'corporate':
        return <CorporateDetailsTab data={corporateData} onChange={handleCorporateChange} />;
      case 'address':
        return <CorporateAddressTab data={addressData} onChange={handleAddressChange} />;
      case 'special':
        return <SpecialOffersTab data={specialOffersData} onChange={handleSpecialOffersChange} />;
      case 'directors':
        return <DirectorsDetailsTab directors={directors} />;
      default:
        return <CorporateDetailsTab data={corporateData} onChange={handleCorporateChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 p-2">
      <div className="max-w-5xl mx-auto">
        <div className="border border-gray-500 bg-light-grey shadow-md">
          {/* Window title bar */}
          <div className="bg-gradient-to-r from-primary-blue to-secondary-blue h-5 flex items-center justify-end px-1">
            <div className="flex gap-0.5">
              <button className="w-4 h-3 bg-gray-200 border border-gray-400 text-[8px] flex items-center justify-center hover:bg-gray-300">?</button>
              <button className="w-4 h-3 bg-gray-200 border border-gray-400 text-[8px] flex items-center justify-center hover:bg-gray-300">×</button>
            </div>
          </div>

          {/* Main content area */}
          <div className="flex">
            {/* Left side - forms */}
            <div className="flex-1 p-1.5">
              <ClientMasterHeader
                clientId={clientId}
                setClientId={setClientId}
                applicationId={applicationId}
                setApplicationId={setApplicationId}
                clientName={clientName}
                setClientName={setClientName}
                baseId={baseId}
                setBaseId={setBaseId}
                clientType={clientType}
                setClientType={setClientType}
                segmentType={segmentType}
                setSegmentType={setSegmentType}
                subSegmentType={subSegmentType}
                setSubSegmentType={setSubSegmentType}
                clientClassification={clientClassification}
                setClientClassification={setClientClassification}
              />

              <div className="mt-1">
                <TabNavigation
                  tabs={tabs}
                  activeTab={activeTab}
                  onTabChange={setActiveTab}
                />
                <div className="border border-t-0 border-border-grey min-h-[280px]">
                  {renderTabContent()}
                </div>
              </div>

              <div className="mt-1">
                <BehindTheScene data={behindTheSceneData} />
              </div>
            </div>

            {/* Right side - action panel */}
            <div className="w-20 flex flex-col justify-end pb-2 pr-1">
              <ActionPanel />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
