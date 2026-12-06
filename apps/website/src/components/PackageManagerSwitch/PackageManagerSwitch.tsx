import {onMount} from 'solid-js';
import {SegmentedControl} from '~/components/SegmentedControl/SegmentedControl';
import {packageManagerCopy} from '~/content/copy';
import {
  choosePackageManager,
  packageManager,
  packageManagers,
  restorePackageManager,
} from '~/core/packageManager';

const options = packageManagers.map(value => ({value, label: value}));

export function PackageManagerSwitch(props: {class?: string}) {
  onMount(restorePackageManager);

  return (
    <SegmentedControl
      options={options}
      value={packageManager()}
      onChange={choosePackageManager}
      label={packageManagerCopy.label}
      size="sm"
      class={props.class}
    />
  );
}
