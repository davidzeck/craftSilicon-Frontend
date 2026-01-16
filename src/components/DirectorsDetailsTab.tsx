import { SectionHeader } from './index';

interface Director {
  clientName: string;
  relation: string;
  sharePercent: string;
}

interface DirectorsDetailsTabProps {
  directors: Director[];
}

export function DirectorsDetailsTab({ directors }: DirectorsDetailsTabProps) {
  return (
    <div className="bg-content-bg min-h-[300px]">
      <SectionHeader title="Personal Details" />

      <div className="p-2">
        {/* Table Header */}
        <div className="grid grid-cols-3 border border-border-grey bg-white">
          <div className="px-3 py-1 text-[11px] font-semibold text-text-dark border-r border-border-grey">
            Client Name
          </div>
          <div className="px-3 py-1 text-[11px] font-semibold text-text-dark border-r border-border-grey">
            Relation
          </div>
          <div className="px-3 py-1 text-[11px] font-semibold text-text-dark">
            Share (%)
          </div>
        </div>

        {/* Table Body */}
        <div className="border-l border-r border-b border-border-grey bg-white min-h-[200px]">
          {directors.length === 0 ? (
            <div className="px-3 py-2 text-[11px] text-text-muted">
              No records to display.
            </div>
          ) : (
            directors.map((director, index) => (
              <div key={index} className="grid grid-cols-3 border-b border-border-grey last:border-b-0">
                <div className="px-3 py-1 text-[11px] text-text-dark border-r border-border-grey">
                  {director.clientName}
                </div>
                <div className="px-3 py-1 text-[11px] text-text-dark border-r border-border-grey">
                  {director.relation}
                </div>
                <div className="px-3 py-1 text-[11px] text-text-dark">
                  {director.sharePercent}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
