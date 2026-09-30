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

## Install

> npm install

## Test

> npm run test

## Notes

- JSON Object Key Ordering: The JSON object returned does not maintain the ordering of the keys and values from the .txt files. If data is needed in same order as the .txt file, you must ask for the data via keys in order.
- Similar Keys: The `alarm` section has keys that are only differentiated by their capitalization: `T AL: +31.1, t AL: 60`
- Blank lines are ignored, and both `\n` and `\r\n` line endings are supported.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
