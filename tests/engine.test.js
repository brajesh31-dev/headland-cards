import assert from 'node:assert/strict';
import {test} from 'node:test';
import {adjacentCard} from '../expand-image-cards/index.js';
test('moves horizontally and wraps at the ends',()=>{
 assert.equal(adjacentCard(0,'ArrowLeft',3),2);
 assert.equal(adjacentCard(2,'ArrowRight',3),0);
 assert.equal(adjacentCard(2,'ArrowUp',3),-1);
});
test('uses vertical arrows for stacked controls',()=>{
 assert.equal(adjacentCard(1,'ArrowDown',3,true),2);
 assert.equal(adjacentCard(0,'ArrowUp',3,true),2);
 assert.equal(adjacentCard(0,'ArrowRight',3,true),-1);
});
test('supports first and last selection and empty states',()=>{
 assert.equal(adjacentCard(2,'Home',3),0);
 assert.equal(adjacentCard(0,'End',3),2);
 assert.equal(adjacentCard(0,'End',0),-1);
});
import {emphasize} from '../quay-notes/index.js';
test('emphasizes exact phrases without matching substrings',()=>{
  assert.deepEqual(emphasize('Blue gate, blue, blueberry.',['blue gate'],['blue']),[['strong','Blue gate'],[null,', '],['em','blue'],[null,', blueberry.']]);
});
test('treats regular expression syntax and HTML as text',()=>{
  assert.deepEqual(emphasize('<a+b>',['a+b']),[[null,'<'],['strong','a+b'],[null,'>']]);
});
import {queryTokens,matchesQuery} from '../wayfinder-questions/index.js';
test('matches published terms without a network or invented answers',()=>{
  assert.deepEqual(queryTokens('Café, CAFÉ; trails'),['cafe','trails']);
  assert.equal(matchesQuery('Ferry runs in the afternoon','Can I take the afternoon ferry?'),true);
  assert.equal(matchesQuery('Ferry runs in the afternoon','Is there a férry?'),true);
  assert.equal(matchesQuery('Ferry runs in the afternoon','afternoon férry'),true);
  assert.equal(matchesQuery('Ferry runs in the afternoon','airplane'),false);
});
