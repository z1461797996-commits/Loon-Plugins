import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Script} from 'node:vm';

const script = new Script(readFileSync(new URL('../JD_feed_ads_remove.js', import.meta.url), 'utf8'));
const endpoint = 'https://api.m.jd.com/client.action?functionId=uniformRecommend9c';
function run(body, url = endpoint) {
  const calls = [];
  script.runInNewContext({$request:{url}, $response:{body}, $done: result => calls.push(result)}, {timeout:1000});
  assert.equal(calls.length, 1);
  return calls[0].body;
}
const ordinary = {name:'普通商品'};
const ad = {extension_id:{ad:9960}};
const marked = {extension_id:JSON.stringify({uniqid:'{"pos_id":"9960"}'})};
const feed = JSON.stringify({wareInfoList:[ordinary,ad]});

test('移除广告，保留普通商品', () => {
  assert.deepEqual(JSON.parse(run(feed)), {wareInfoList:[ordinary]});
});
test('嵌套列表仅移除匹配类型的广告，保留分页字段', () => {
  const input = {data:{wareInfoList:[marked,{...marked,itemType:66}]},page:2};
  assert.deepEqual(JSON.parse(run(JSON.stringify(input))), {data:{wareInfoList:[marked]},page:2});
});
test('不修改其他接口', () => {
  assert.equal(run(feed,endpoint+'Other'),undefined);
});
test('异常数据原样放行', () => {
  for (const body of ['{','{}','',JSON.stringify({wareInfoList:[{extension_id:'{'}]})])
    assert.equal(run(body),undefined);
});
test('保留 Base64 编码和中文', () => {
  const result = run(Buffer.from(feed).toString('base64'));
  assert.deepEqual(JSON.parse(Buffer.from(result,'base64').toString()),{wareInfoList:[ordinary]});
});
