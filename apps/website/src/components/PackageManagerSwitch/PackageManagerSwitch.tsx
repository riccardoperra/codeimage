import {SegmentedControl} from '~/components/SegmentedControl/SegmentedControl';
import {packageManagerCopy} from '~/content/copy';
import {
  packageManager,
  packageManagers,
  setPackageManager,
} from '~/core/packageManager';

const options = packageManagers.map(value => ({value, label: value}));

export function PackageManagerSwitch(props: {class?: string}) {
  return (
    <SegmentedControl
      options={options}
      value={packageManager()}
      onChange={setPackageManager}
      label={packageManagerCopy.label}
      size="sm"
      class={props.class}
    />
  );
}
