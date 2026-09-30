// tests/parser.test.ts

import { parseFTTextToJson } from '../src/parser';

import { fullFridgeTagText, shortFridgeTagText } from './fullFridgeTagText';

test('Parses full text and has 60 records and 2 non-temp records', () => {
  const parsed = parseFTTextToJson(fullFridgeTagText)
  expect(Object.keys(parsed['Hist']).length).toEqual(62);
  expect(parsed['Sig']).toEqual('5850545534a542362ee432599f9cc27bcd485336453ca75792fc4196eb19816d297458cd1015535c311d338c7b70c36aa4febf88945d12d8bc91d896fd95d2d9');
});

test('Parses short text and matches', () => {
  expect(parseFTTextToJson(shortFridgeTagText)).toEqual({"Cert": {"Issuer": "Berlinger & Co. AG", "Lot": "1793_20_08", "Owner": "Berlinger & Co. AG", "Public Key": "e575b8b9dd5d799296ad3941688382eecc2c667a56eb164c37a33ade0fa63313ed8691d45bda43bb895c9383e8141766d188aa7857c44d586af123fbe97404ac", "Valid from": "2020-08-21 07:42", "Vers": "1.0"}, "Conf": {"Alarm": {"0": {"T AL": "+31.1", "t AL": "60"}, "1": {"T AL": "+46.4", "t AL": "600"}}, "Alarm Indication": "0", "CID": "62200010", "Det Report": "19", "Int Sensor": {"Offset": "+0.0", "Timeout": "1"}, "Lot": "1793_20_08", "Measurement delay": "10", "Moving Avrg": "1", "PCB": "BG0114904566", "Report history length": "60", "Serial": "160600198265", "Temp unit": "F", "Test Res": "1", "Test TS": "2022-04-20 07:31", "Use ext devices": "0", "User Alarm Config": "0", "User Clock Config": "1", "Zone": "0.00"}, "Device": "Q-tag Fridge-tag 2 E", "Errors": {"15": {"Err Count": "1", "Err TS": "2023-07-16 20:39"}, "19": {"Err Count": "1", "Err TS": "2023-01-27 22:27"}, "7": {"Err Count": "1", "Err TS": "2023-02-13 22:33"}}, "Fw Vers": "3.4p0o", "Hist": {"1": {"Alarm": {"0": {"C A": "0", "TS A": "13:04", "t Acc": "128"}, "1": {"C A": "0", "TS A": "00:00", "t Acc": "718"}}, "Avrg T": "+63.1", "Checked": {"TS PM": "14:18"}, "Date": "2024-06-19", "Events": "16", "Int Sensor timeout": {"t AccST": "0"}, "Max T": "+77.9", "Min T": "+6.6", "TS Max T": "10:11", "TS Min T": "14:07"}, "2": {"Alarm": {"0": {"t Acc": "0"}, "1": {"C A": "0", "TS A": "00:00", "t Acc": "1440"}}, "Avrg T": "+72.9", "Date": "2024-06-18", "Events": "0", "Int Sensor timeout": {"t AccST": "0"}, "Max T": "+75.6", "Min T": "+68.9", "TS Max T": "16:51", "TS Min T": "10:12"}, "3": {"Alarm": {"0": {"t Acc": "0"}, "1": {"C A": "0", "TS A": "00:00", "t Acc": "1440"}}, "Avrg T": "+71.1", "Date": "2024-06-17", "Events": "0", "Int Sensor timeout": {"t AccST": "0"}, "Max T": "+74.3", "Min T": "+68.5", "TS Max T": "20:19", "TS Min T": "08:28"}, "TS Actv": "2023-11-09 21:03", "TS Report Creation": "2024-06-19 14:21"}, "Sensor": "1", "Sig": "5850545534a542362ee432599f9cc27bcd485336453ca75792fc4196eb19816d297458cd1015535c311d338c7b70c36aa4febf88945d12d8bc91d896fd95d2d9", "Sig Cert": "7d2a999497e3026f567163354fc78feb006848424e08270d3b58db8068999738d2e09afa94a34a24b6d753d30a0599886b128dcfe63298b18b6b096635471aa5", "Vers": "0.5"});
});

test('Parses README example and ouputs corresponding JSON object', () => {
  const readMeText = `Device: Q-tag Fridge-tag 2 E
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
   T AL: +46.4, t AL: 600`;
  expect(parseFTTextToJson(readMeText)).toEqual({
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
  });
});

test('Parses the last line whether or not the text ends with a newline', () => {
  const text = `Device: Q-tag Fridge-tag 2 E
Sig: abc123`;
  const expected = { "Device": "Q-tag Fridge-tag 2 E", "Sig": "abc123" };
  expect(parseFTTextToJson(text)).toEqual(expected);
  expect(parseFTTextToJson(text + '\n')).toEqual(expected);
});

test('Parses text that ends inside a nested section', () => {
  expect(parseFTTextToJson(`Conf:
 Alarm:
  0:
   T AL: +31.1, t AL: 60`)).toEqual({ "Conf": { "Alarm": { "0": { "T AL": "+31.1", "t AL": "60" } } } });
});

test('Ignores blank lines, including inside a nested section', () => {
  expect(parseFTTextToJson(`Device: Q-tag Fridge-tag 2 E

Int Sensor:
 Timeout: 1

 Offset: +0.0

Sensor: 1
`)).toEqual({ "Device": "Q-tag Fridge-tag 2 E", "Int Sensor": { "Timeout": "1", "Offset": "+0.0" }, "Sensor": "1" });
});

test('Parses Windows (CRLF) line endings', () => {
  expect(parseFTTextToJson('Conf:\r\n Serial: 160600198265\r\nSensor: 1\r\n')).toEqual({
    "Conf": { "Serial": "160600198265" },
    "Sensor": "1"
  });
});

test('Keeps colons in values and splits only on the first colon', () => {
  expect(parseFTTextToJson('Checked:\n TS PM: 14:18')).toEqual({ "Checked": { "TS PM": "14:18" } });
});
