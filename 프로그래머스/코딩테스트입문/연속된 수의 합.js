function solution(num, total) {
  const answer = [];

  const baseSum = (num * (num - 1)) / 2;
  const start = (total - baseSum) / num;

  for (let i = 0; i < num; i++) {
    answer.push(start + i);
  }

  return answer;
}
