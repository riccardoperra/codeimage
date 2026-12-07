import {useI18n} from '@codeimage/locale';
import {HStack} from '@codeimage/ui';
import {Button, TextField} from '@codeui/solid';
import {
  Dialog,
  DialogPanelContent,
  DialogPanelFooter,
} from '@codeui/solid/dialog';
import type {ControlledDialogProps} from '@core/hooks/createControlledDialog';
import {useModality} from '@core/hooks/isMobile';
import type {Element as JSXElement, VoidProps} from 'solid-js';
import {createSignal} from 'solid-js';
import type {AppLocaleEntries} from '../../i18n';

export interface RenameContentDialogProps extends ControlledDialogProps {
  onConfirm: (name: string) => void;
  message: JSXElement;
  title: string;
  initialValue?: string;
}

export function RenameContentDialog(
  props: VoidProps<RenameContentDialogProps>,
): JSXElement {
  const [t] = useI18n<AppLocaleEntries>();
  const [name, setName] = createSignal(props.initialValue ?? '');
  const modality = useModality();

  let input: HTMLInputElement | undefined;
  return (
    <Dialog
      size="xs"
      title={props.title}
      closeLabel={t('common.close')}
      onOpenChange={props.onOpenChange}
      open={props.isOpen}
      onCloseAutoFocus={props.onCloseAutoFocus}
      onOpenAutoFocus={event => {
        const target = modality === 'mobile' ? event.currentTarget : input;
        if (target instanceof HTMLElement) {
          event.preventDefault();
          target.focus({preventScroll: true});
        }
      }}
    >
      <DialogPanelContent>
        <TextField
          ref={el => (input = el)}
          label={props.message}
          onChange={setName}
          value={name()}
        />
      </DialogPanelContent>
      <DialogPanelFooter>
        <HStack spacing={'2'} justifyContent={'flexEnd'}>
          <Button
            block
            size={'md'}
            type="button"
            variant={'secondary'}
            onClick={() => props.onOpenChange(false)}
          >
            {t('common.close')}
          </Button>

          <Button
            block
            size={'md'}
            type="button"
            variant={'primary'}
            onClick={() => {
              props.onConfirm(name());
              props.onOpenChange(false);
            }}
          >
            {t('common.confirm')}
          </Button>
        </HStack>
      </DialogPanelFooter>
    </Dialog>
  );
}
