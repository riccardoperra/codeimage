export interface RemoteProject {
  id: () => string | undefined;
  loggedIn: () => boolean;
  readOnly: () => boolean;
}

type Timer = ReturnType<typeof setTimeout>;

interface SaveLane {
  indicator?: Timer;
  save?: Timer;
  write: () => void;
}

const writeTails = new Map<string, Promise<unknown>>();

function enqueueWrite(id: string, write: () => Promise<unknown>) {
  const tail = Promise.resolve(writeTails.get(id))
    .then(write)
    .catch(() => undefined);
  writeTails.set(id, tail);
  void tail.then(() => {
    if (writeTails.get(id) === tail) writeTails.delete(id);
  });
}

export function createRemoteSaves<T>(
  project: RemoteProject,
  save: (id: string, state: T) => Promise<unknown>,
  setPending: (pending: boolean) => void,
) {
  const lanes = new Map<string, SaveLane>();
  let disposed = false;

  function schedule(state: T) {
    const id = project.id();
    if (disposed || !id || !project.loggedIn() || project.readOnly()) return;
    const previous = lanes.get(id);
    clearTimeout(previous?.indicator);
    clearTimeout(previous?.save);
    const lane: SaveLane = {
      write: () => enqueueWrite(id, () => save(id, state)),
    };
    lanes.set(id, lane);
    lane.indicator = setTimeout(() => {
      if (project.id() === id) setPending(true);
      lane.save = setTimeout(() => {
        lanes.delete(id);
        lane.write();
        if (project.id() === id) setPending(false);
      }, 3000);
    }, 150);
  }

  function dispose() {
    disposed = true;
    const loggedIn = project.loggedIn();
    for (const lane of lanes.values()) {
      clearTimeout(lane.indicator);
      clearTimeout(lane.save);
      if (loggedIn) lane.write();
    }
    lanes.clear();
  }

  return {schedule, dispose};
}
