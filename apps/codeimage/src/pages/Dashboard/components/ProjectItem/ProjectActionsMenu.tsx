import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuTrigger,
} from '@codeui/solid/dropdown-menu';
import {IconButton} from '@codeui/solid';
import {createDropdownFocus} from '../../../../hooks/create-dropdown-focus';

export interface ProjectActionsMenuProps {
  renameLabel: string;
  duplicateLabel: string;
  deleteLabel: string;
  onRename(opener: HTMLElement | undefined): void;
  onDuplicate(): void;
  onDelete(opener: HTMLElement | undefined): void;
}

export function ProjectActionsMenu(props: ProjectActionsMenuProps) {
  const focus = createDropdownFocus();
  return (
    <DropdownMenu modal={false} onOpenChange={focus.onOpenChange}>
      <DropdownMenuTrigger
        as={IconButton}
        ref={focus.setTrigger}
        variant="secondary"
        size="xs"
        aria-label="Menu"
      >
        <svg
          viewBox="0 0 24 24"
          width={16}
          height={16}
          fill="currentColor"
          aria-hidden="true"
        >
          <circle cx={6} cy={12} r={1.5} />
          <circle cx={12} cy={12} r={1.5} />
          <circle cx={18} cy={12} r={1.5} />
        </svg>
      </DropdownMenuTrigger>
      <DropdownMenuPortal>
        <DropdownMenuContent ref={focus.setPanel}>
          <DropdownMenuItem onSelect={() => props.onRename(focus.getTrigger())}>
            {props.renameLabel}
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => props.onDuplicate()}>
            {props.duplicateLabel}
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => props.onDelete(focus.getTrigger())}>
            {props.deleteLabel}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenuPortal>
    </DropdownMenu>
  );
}
