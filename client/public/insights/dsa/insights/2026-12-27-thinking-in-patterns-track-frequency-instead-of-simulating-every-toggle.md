# Thinking in Patterns: Track Frequency Instead of Simulating Every Toggle

---

## 1. Context

Today, I solved **Toggle Light Bulbs (LeetCode 3842)**.

The problem gives us a list of bulb numbers.

Initially, all 100 bulbs are switched OFF.

Whenever a bulb number appears in the input, its state gets toggled.

If it is OFF, it becomes ON.

If it is ON, it becomes OFF.

Finally, we need to return the bulbs that remain ON, sorted in ascending order.

At first, I thought about how to track the state of every bulb.

But after observing the toggle behaviour, I realized there was another way to approach the problem.

I didn't actually need to simulate every toggle.

I only needed to understand how many times each bulb appeared.

---

## 2. My First Observation

I started thinking about what happens when the same bulb appears repeatedly.

Consider a single bulb.

```text
1st occurrence → ON
2nd occurrence → OFF
3rd occurrence → ON
4th occurrence → OFF
5th occurrence → ON
```

Then I noticed something.

The final state doesn't depend on the exact number of occurrences.

It only depends on whether that number is **odd or even**.

```text
Odd frequency  → ON
Even frequency → OFF
```

Mathematically,

```java
frequency % 2 != 0
```

means the bulb remains ON.

While,

```java
frequency % 2 == 0
```

means the bulb remains OFF.

That was the observation that shaped my solution.

---

## 3. Why I Chose HashMap

Once I understood that the final state depended on frequency, my next question was:

> "How do I efficiently find the occurrence frequency of every bulb?"

I needed a way to associate each bulb number with its frequency.

That's when I thought about **HashMap**.

I could represent the information as:

```text
Bulb Number → Frequency
```

For example:

```text
bulbs = [10, 30, 20, 10, 30, 40]
```

The resulting frequency map would look like:

```text
10 → 2
20 → 1
30 → 2
40 → 1
```

In Java, I used:

```java
Map<Integer, Integer> bulbFreq = new HashMap<>();
```

Then I traversed the input list and updated the frequency.

```java
for (int bulb : bulbs) {
    bulbFreq.put(
        bulb,
        bulbFreq.getOrDefault(bulb, 0) + 1
    );
}
```

The `getOrDefault()` method made this particularly convenient.

If the bulb already existed in the map, I retrieved its current frequency.

Otherwise, I started with zero and incremented it.

This allowed me to calculate the frequencies in a single traversal.

---

## 4. Extracting the Bulbs That Remain ON

After calculating the frequencies, the remaining task was straightforward.

I traversed the HashMap keys and checked their corresponding frequencies.

If the frequency was odd, I added that bulb to the result.

```java
for (int bulb : bulbFreq.keySet()) {

    if (bulbFreq.get(bulb) % 2 != 0) {
        bulbs.add(bulb);
    }
}
```

Initially, I cleared the original list before storing the resulting bulb numbers.

```java
bulbs.clear();
```

One small issue I encountered was that HashMap doesn't guarantee sorted iteration order.

My solution produced the correct bulb numbers, but their order didn't match the expected output.

The problem explicitly required ascending order.

So I added:

```java
Collections.sort(bulbs);
```

That completed the solution.

---

## 5. Accepted Solution

After implementing the frequency-based approach and sorting the result, the solution was accepted.

![Accepted Toggle Light Bulbs Solution](/images/images-from-learning/bulbs-prob-sol.png)

The interesting part was that I never actually simulated the ON/OFF state of individual bulbs.

Instead, I calculated their occurrence frequencies and used the odd/even property to determine their final states.

That completely eliminated the need to simulate every toggle.

---

## 6. The Bigger Realization

While reviewing my solution, I realized something important about the way I approached this problem.

I didn't choose HashMap simply because it was a commonly used data structure.

I chose it because of the information I needed.

My reasoning was:

```text
Observe Toggle Behaviour
          ↓
Identify Odd/Even Pattern
          ↓
Need Frequency of Each Element
          ↓
Choose HashMap
          ↓
Count Occurrences
          ↓
Extract Odd-Frequency Elements
          ↓
Sort the Result
```

The data structure selection came from understanding the problem.

Not the other way around.

---

## 7. Exploring Another Approach

After solving the problem using HashMap, I explored whether the same observation could be represented differently.

Since I only cared about whether a bulb appeared an odd or even number of times, storing its complete frequency wasn't strictly necessary.

I could use a **HashSet** instead.

The idea was simple:

- If the bulb isn't in the set, add it.
- If the bulb is already in the set, remove it.

For every occurrence, the bulb switches between being present and absent.

```java
Set<Integer> set = new HashSet<>();

for (int bulb : bulbs) {
    if (!set.add(bulb)) {
        set.remove(bulb);
    }
}
```

Finally, I could convert the set into a list and sort it.

```java
List<Integer> result = new ArrayList<>(set);

Collections.sort(result);

return result;
```

Both approaches have the same asymptotic time complexity.

However, HashSet represents the actual requirement more directly because I only need to track frequency parity, not the complete frequency.

This was a useful reminder that choosing an appropriate data structure is itself an important part of DSA.

---

## 8. Complexity Analysis

Let:

- `n` = Total number of bulbs.
- `k` = Number of unique bulbs.

For my HashMap approach:

| Operation | Complexity |
|---|---|
| Frequency calculation | O(n) average |
| HashMap traversal | O(k) |
| Frequency lookup | O(1) average |
| Sorting | O(k log k) |

Therefore:

**Time Complexity:**

```text
O(n + k log k)
```

In the worst case, when every bulb is unique:

```text
O(n log n)
```

**Auxiliary Space Complexity:**

```text
O(k)
```

The HashMap stores at most `k` unique bulb entries. The sorting operation also requires auxiliary space.

---

## 9. Takeaway

This problem taught me two important things.

The first is about identifying mathematical properties.

Instead of repeatedly simulating ON/OFF transitions, I recognized that the final state depends entirely on frequency parity.

The second is about choosing the right data structure.

I needed frequency information, so I initially chose HashMap.

Later, I realized HashSet could represent the same odd/even behaviour without maintaining complete frequency counts.

Both approaches were valid, but the reasoning behind choosing them was what mattered.

One question I want to keep asking myself while solving DSA problems is:

> "What information do I actually need to solve this problem, and which data structure represents that information most naturally?"

Sometimes, understanding what information is necessary is just as important as understanding the algorithm itself.

---

## Resources

- 📖 **LeetCode Problem:** https://leetcode.com/problems/toggle-light-bulbs/
- 💻 **My Accepted Solution:** [Add your LeetCode submission URL]

---

## Author

**Ramalingam Jayavelu**

Portfolio: [linga.engineer](https://linga.engineer)  
GitHub: [github.linga.engineer](https://github.linga.engineer)  
LinkedIn: [linkedin.linga.engineer](https://linkedin.linga.engineer)  
LeetCode: [leetcode.linga.engineer](https://leetcode.linga.engineer)  
Blogs: [blogs.linga.engineer](https://blogs.linga.engineer)  
Email: [contact@linga.engineer](mailto:contact@linga.engineer)