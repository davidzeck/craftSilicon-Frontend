import { Button } from './index';

interface ActionPanelProps {
  onView?: () => void;
  onAdd?: () => void;
  onEdit?: () => void;
  onClose?: () => void;
  onSave?: () => void;
  onCancel?: () => void;
}

export function ActionPanel({
  onView,
  onAdd,
  onEdit,
  onClose,
  onSave,
  onCancel,
}: ActionPanelProps) {
  return (
    <div className="flex flex-col gap-1 p-2">
      <Button onClick={onView}>View</Button>
      <Button onClick={onAdd}>Add</Button>
      <Button onClick={onEdit}>Edit</Button>
      <Button onClick={onClose}>Close</Button>
      <Button onClick={onSave}>Save</Button>
      <Button onClick={onCancel}>Cancel</Button>
    </div>
  );
}
