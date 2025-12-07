import React, { useEffect, useRef, useState } from 'react';
import { DayPilot, DayPilotScheduler } from "@daypilot/daypilot-lite-react";
import './Scheduler.css';

const Scheduler = () => {
  const [scheduler, setScheduler] = useState(null);
  const [events, setEvents] = useState([]);
  const [resources, setResources] = useState([]);
  const config = {
    timeHeaders: [{"groupBy":"Month"},{"groupBy":"Day","format":"d"}],
    eventHeight: 50,
    scale: "Day",
    startDate: "2026-05-01",
    days: 31,
    timeRangeSelectedHandling: "Enabled",
    onTimeRangeSelected: async (args) => {
      const dp = args.control;
      const modal = await DayPilot.Modal.prompt("Create a new event:", "Event 1");
      dp.clearSelection();
      if (modal.canceled) { return; }
      dp.events.add({
        start: args.start,
        end: args.end,
        id: DayPilot.guid(),
        resource: args.resource,
        text: modal.result
      });
    },
    treeEnabled: true,
    onBeforeEventRender: args => {
      const progress = (args.data.tags && args.data.tags.progress) || 0;
      args.data.areas = [
        {
          left: 2,
          right: 2,
          bottom: 2,
          height: 6,
          html: `<div class="progress-bar" style="width: ${progress}%"></div>`
        },
        {
          left: 4,
          right: 4,
          bottom: 10,
          height: 12,
          fontColor: "#666",
          style: "font-size: 11px",
          // style: "display: flex; justify-content: center;",
          text: `${progress}%`
        }
      ];
    }
  };

  useEffect(() => {

    setEvents([
      {
        id: 1,
        text: "Event 1",
        start: "2026-05-02T00:00:00",
        end: "2026-05-05T00:00:00",
        resource: "A",
        tags: {
          progress: 50
        }
      },
      {
        id: 2,
        text: "Event 2",
        start: "2026-05-06T00:00:00",
        end: "2026-05-13T00:00:00",
        resource: "A",
        barColor: "#38761d",
        barBackColor: "#93c47d",
        tags: {
          progress: 25
        }
      },
      {
        id: 3,
        text: "Event 3",
        start: "2026-05-03T00:00:00",
        end: "2026-05-09T00:00:00",
        resource: "C",
        barColor: "#f1c232",
        barBackColor: "#f1c232",
        tags: {
          progress: 30
        }
      },
      {
        id: 4,
        text: "Event 3",
        start: "2026-05-02T00:00:00",
        end: "2026-05-08T00:00:00",
        resource: "E",
        barColor: "#cc0000",
        barBackColor: "#ea9999",
        tags: {
          progress: 90
        }
      }
    ]);

    setResources([
      {name: "Resource A", id: "A"},
      {name: "Resource B", id: "B"},
      {name: "Resource C", id: "C"},
      {name: "Resource D", id: "D"},
      {name: "Resource E", id: "E"},
      {name: "Resource F", id: "F"},
      {name: "Resource G", id: "G"}
    ]);

  }, []);

  return (
    <div>
      <DayPilotScheduler
        {...config}
        events={events}
        resources={resources}
        controlRef={setScheduler}
      />
    </div>
  );
}
export default Scheduler;
