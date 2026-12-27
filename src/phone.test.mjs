import assert from 'node:assert/strict';
import test from 'node:test';
import { maskPhone, phonePattern } from './phone.ts';

// Набирает по одной клавише, как в поле формы: отвергнутая цифра в поле не попадает
const type = keys => [...keys].reduce((value, key) => maskPhone(value + key, value) ?? value, '');
// Атрибут pattern браузер читает с флагом v
const valid = number => RegExp(`^(?:${phonePattern})$`, 'v').test(number);

test('номер набирают по-разному, получается один', () => {
  for (const keys of [
    '7057579190',
    '87057579190',
    '77057579190',
    '+77057579190',
    '+7 (705) 757-91-90',
    '8 705 757 91 90'
  ])
    assert.equal(type(keys), '+7 (705) 757-91-90', keys);
  for (const keys of ['7771234567', '87771234567', '77771234567', '+77771234567'])
    assert.equal(type(keys), '+7 (777) 123-45-67', keys);
  for (const keys of ['89161234567', '9161234567']) assert.equal(type(keys), '+7 (916) 123-45-67', keys);
  for (const keys of ['84951234567', '4951234567']) assert.equal(type(keys), '+7 (495) 123-45-67', keys);
  for (const keys of ['88121234567', '8121234567']) assert.equal(type(keys), '+7 (812) 123-45-67', keys);
});

test('номер вставляют целиком: в пустое поле, после +7 и вместо старого', () => {
  for (const text of ['+7 705 757 91 90', '87057579190', '7057579190', 'тел. 8 (705) 757-91-90', 'tel:+77057579190'])
    for (const [now, before] of [
      [text, ''],
      ['+7 (' + text, '+7 ('],
      [text, '+7 (916) 123-45-67']
    ])
      assert.equal(maskPhone(now, before), '+7 (705) 757-91-90', now);
});

test('цифры, с которых номер не бывает, не вводятся', () => {
  assert.equal(type('1234567890'), '+7 (345) 678-90');
  assert.equal(type('0000000000'), '');
  assert.equal(type('1111111111'), '');
  assert.equal(type('5555555555'), '');
  assert.equal(type('73'), '+7 (7');
  assert.equal(type('70575791905'), '+7 (705) 757-91-90');
  assert.equal(type('denvorko'), '');
  for (const foreign of ['+375291234567', '+998901234567', '998901234567', '+380671234567', '@denvorko', 'a@b.kz'])
    for (const before of ['', '+7 (']) assert.equal(maskPhone(before + foreign, before), undefined, foreign);
});

test('стирать можно до пустого поля и в середине номера', () => {
  assert.equal(maskPhone('+7 (', '+7 (7'), '');
  assert.equal(maskPhone('+7 (705) ', '+7 (705) 7'), '+7 (705');
  assert.equal(maskPhone('+7 (75) 757-91-90', '+7 (705) 757-91-90'), '+7 (757) 579-19-0');
  assert.equal(maskPhone('+7 (7757) 579-19-0', '+7 (757) 579-19-0'), '+7 (775) 757-91-90');
});

test('дальше пускает только целый номер с настоящим кодом', () => {
  for (const good of ['+7 (705) 757-91-90', '+7 (727) 250-00-01', '+7 (999) 123-45-67', '+7 (812) 123-45-67'])
    assert.ok(valid(good), good);
  for (const bad of [
    '',
    '+',
    '+7 (705',
    '+7 (705) 757-91-9',
    '+7 (757) 123-45-67',
    '+7 (777) 777-77-77',
    '+7 (999) 000-00-00'
  ])
    assert.ok(!valid(bad), bad);
});
