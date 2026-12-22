# ft-data-parser

Typescript library to parse [Berlinger's Fridge Tag](https://www.berlinger.com/cold-chain-monitoring-solutions/refrigerator-temperature-monitoring-solution) .txt files into JSON objects.

For a one-to-one conversion of .txt to a JSON object, use **parseFTTextToJson**.

```.txt
Device: Q-tag Fridge-tag 2 E
Vers: 0.5
Fw Vers: 3.4p0o
Sensor: 1
Conf:
 Serial: 160600198265
 PCB: BG0114904566
 CID: 62200010
 Alarm:
  0:
   T AL: +31.1, t AL: 60
  1:
   T AL: +46.4, t AL: 600
```

The above, when input as a string to **parseFTTextToJson**, will output the following:

```JSON
{
  "Device": "Q-tag Fridge-tag 2 E",
  "Vers": "0.5",
  "Fw Vers": "3.4p0o",
  "Sensor": "1",
  "Conf": {
    "Serial": "160600198265",
    "PCB": "BG0114904566",
    "CID": "62200010",
    "Alarm": {
      "0": {
        "T AL": "+31.1",
        "t AL": "60"
      },
      "1": {
        "T AL": "+46.4",
        "t AL": "600"
      }
    }
  }
}
```

To use the code, you would import and call it as follows:

```ts
import { parseFTTextToJson } from './src/parser';
import * as fs from 'fs';

// Example usage with a local file:
const filePath = './path/to/your/fridgetag.txt';
const textContent = fs.readFileSync(filePath, 'utf-8');
const parsedData = parseFTTextToJson(textContent);
console.log(parsedData);
```

For asynchronous file reading:

```ts
import { parseFTTextToJson } from './src/parser';
import * as fs from 'fs/promises';

async function parseFridgeTagFile(filePath: string) {
  try {
    const textContent = await fs.readFile(filePath, 'utf-8');
    const parsedData = parseFTTextToJson(textContent);
    return parsedData;
  } catch (error) {
    console.error('Error reading or parsing file:', error);
    throw error;
  }
}

// Usage:
parseFridgeTagFile('./path/to/your/fridgetag.txt')
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

## Understanding the alarm settings

A Fridge-tag file records the alarm settings of the device that wrote it. They are near the top, under `Conf` > `Alarm`. With the standard vaccine refrigerator settings, a Celsius device shows:

```.txt
Conf:
 Alarm:
  0:
   T AL: -0.5, t AL: 60
  1:
   T AL: +8.0, t AL: 600
```

| Entry | Alarm | `T AL` (temperature limit) | `t AL` (time limit, in minutes) | Meaning |
| --- | --- | --- | --- | --- |
| `0` | Low | `-0.5` | `60` | Alarms after 1 hour in a row at or below -0.5°C |
| `1` | High | `+8.0` | `600` | Alarms after 10 hours in a row above +8°C |

- **Check your own file.** Settings vary: a device used in a freezer, for example, may have different limits.
- **Units.** Temperatures use the unit in `Conf` > `Temp unit` (`C` or `F`). The same standard limits appear as `+31.1` and `+46.4` in Fahrenheit, as in the example above. `t AL` is always in minutes.

Each day under `Hist` has its own `Alarm` section, with the same `0` (low) and `1` (high) entries:

```.txt
  Alarm:
   0:
    t Acc: 0
   1:
    t Acc: 631, TS A: 21:08, C A: 0
```

- `t Acc` is the total number of minutes beyond the limit that day. Separate excursions are added together, so this can be above zero, or even above `t AL`, without an alarm.
- `TS A` is the time the alarm triggered. It is only present on days with an active alarm, and is `00:00` when the alarm carried over from the day before.
- An excursion can span midnight. If the temperature is too high for 338 minutes before midnight, a 600-minute alarm triggers 262 minutes into the next day, at `04:22`.

This library returns all of these values as strings, exactly as they appear in the file. It does not convert units or evaluate alarms.

These descriptions are based on files exported from Fridge-tag 2, 2 E and 2 L devices. They are not an official Berlinger specification.

## Install

> npm install

## Test

> npm run test

## Notes

- JSON Object Key Ordering: The JSON object returned does not maintain the ordering of the keys and values from the .txt files. If data is needed in same order as the .txt file, you must ask for the data via keys in order.
- Similar Keys: The `alarm` section has keys that are only differentiated by their capitalization: `T AL: +31.1, t AL: 60`. `T AL` is a temperature and `t AL` is a time in minutes; see [Understanding the alarm settings](#understanding-the-alarm-settings).
- Blank lines are ignored, and both `\n` and `\r\n` line endings are supported.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
