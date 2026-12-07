import {useI18n} from '@codeimage/locale';
import {HStack} from '@codeimage/ui';
import {Button} from '@codeui/solid';
import {AlertDialog} from '@codeui/solid/alert-dialog';
import type {ControlledDialogProps} from '@core/hooks/createControlledDialog';
import type {Element as JSXElement, VoidProps} from 'solid-js';
import type {AppLocaleEntries} from '../../i18n';

interface ConfirmDialogProps extends ControlledDialogProps {
  onConfirm: () => void;
  title: string;
  message: JSXElement;
}

export function ConfirmDialog(
  props: VoidProps<ConfirmDialogProps>,
): JSXElement {
  const [t] = useI18n<AppLocaleEntries>();
  return (
    <AlertDialog open={props.isOpen} onOpenChange={props.onOpenChange}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay />
        <AlertDialog.Content onCloseAutoFocus={props.onCloseAutoFocus}>
          <AlertDialog.Title>{props.title}</AlertDialog.Title>
          <AlertDialog.Description>{props.message}</AlertDialog.Description>
          <HStack spacing="2" justifyContent="flexEnd">
            <Button
              size="md"
              type="button"
              variant="secondary"
              onClick={() => props.onOpenChange(false)}
            >
              {t('common.close')}
            </Button>
            <Button
              size="md"
              type="button"
              variant="negative"
              onClick={() => {
                props.onConfirm();
                props.onOpenChange(false);
              }}
            >
              {t('common.confirm')}
            </Button>
          </HStack>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog>
  );
}
