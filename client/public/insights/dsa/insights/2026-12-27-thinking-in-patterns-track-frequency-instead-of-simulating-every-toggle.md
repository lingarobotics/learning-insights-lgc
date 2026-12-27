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

There is something worth mentioning about this decision.

I didn't arrive at HashMap completely unfamiliar with the concept.

In an earlier learning session, the same AI had helped me understand that **HashMap is useful when a problem requires frequency counting**.

That learning stayed with me.

Today, when I identified frequency as the information I needed, I remembered that concept and independently chose HashMap.

I didn't need to ask AI which data structure to use this time.

An earlier learning had already helped me make that decision.

---

## 4. An Unexpected Implementation Learning: Iterating Through HashMap

After calculating the frequencies, I wanted to iterate through the HashMap and extract the bulbs that remained ON.

Since I was already familiar with enhanced `for-each` loops, I casually tried using the HashMap just like an array or a list.

My attempt looked like this:

```java
for (int bulb : bulbFreq) {
    // Check frequency and extract the bulb
}
```

But it threw a compilation error.

The error pointed directly at the iteration statement:

```java
for (int bulb : bulbFreq)
```

That made me realize that something was wrong with the way I was trying to iterate.

I already knew how to use an enhanced `for-each` loop with arrays and lists, but I wasn't aware of how HashMap iteration worked in Java.

So, I went to AI.

Not to ask:

> "Give me the solution."

Not to ask it to rewrite my code.

I asked one specific question:

> **"Can HashMap be iterable?"**

AI explained that `HashMap` does not directly implement the `Iterable` interface. That's why I couldn't use the map itself directly in an enhanced `for-each` loop.

Then I asked how to iterate through it.

It introduced me to three collection-view methods:

- `keySet()` to iterate through keys.
- `values()` to iterate through values.
- `entrySet()` to iterate through key-value pairs.

For my requirement, I only needed the bulb numbers, which were the keys.

So, the solution was simply:

```java
for (int bulb : bulbFreq.keySet()) {
    // Access each bulb
}
```

Just by adding `.keySet()`, the iteration problem was solved.

I could continue with the approach I had already designed.

This was a small change in code, but a meaningful addition to my Java knowledge.

I already knew why I needed HashMap.

I already knew what information I wanted to store.

But I didn't know how to iterate through its keys.

Now I do.

**Choosing the right data structure is important. Knowing how to implement and use that data structure is equally important.**

This `keySet()` learning is something I can carry into future problems whenever I need to iterate through the keys of a HashMap.

---

## 5. Extracting the Bulbs That Remain ON

With the iteration issue resolved, the remaining task was straightforward.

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

## 6. Accepted Solution

After implementing the frequency-based approach and sorting the result, the solution was accepted.

![Accepted Toggle Light Bulbs Solution](/images/images-from-learning/bulbs-prob-sol.png)

The interesting part was that I never actually simulated the ON/OFF state of individual bulbs.

Instead, I calculated their occurrence frequencies and used the odd/even property to determine their final states.

That completely eliminated the need to simulate every toggle.

---

## 7. The Bigger Realization: Learning Compounds

While reviewing my solution, I realized something important about the way I approached this problem.

My reasoning was:

```text
Observe Toggle Behaviour
         ↓
Identify Odd/Even Pattern
         ↓
Need Frequency of Each Element
         ↓
Remember Previous HashMap Learning
         ↓
Choose HashMap
         ↓
Count Occurrences
         ↓
Discover the Iteration Limitation
         ↓
Learn keySet()
         ↓
Extract Odd-Frequency Elements
         ↓
Sort the Result
```

There are two learning connections here.

**The first learning helped me make today's decision.**

Previously, AI had helped me understand when HashMap is useful: when frequency counting is required.

Today, I applied that knowledge myself.

I recognized the frequency requirement and selected HashMap without needing AI to make that decision for me.

**The second learning will help me in future implementations.**

Today, I discovered that I cannot directly iterate through a HashMap using an enhanced `for-each` loop.

By asking one focused question, I learned about `keySet()` and how to use it.

Whenever I need to iterate through the keys of a HashMap in a future problem, I can apply this knowledge.

One earlier learning helped me choose the data structure today.

One new learning will help me implement it better tomorrow.

That's how learning should build upon itself.

---

## 8. Exploring Another Approach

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

This was another useful reminder that choosing an appropriate data structure is itself an important part of DSA.

---

## 9. Complexity Analysis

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

The HashMap stores at most `k` unique bulb entries. The sorting operation may also require additional temporary space.

---

## 10. Takeaway: Learn, Understand, Leverage AI

This problem reminded me of something I strongly believe in:

**Learn. Understand. Leverage AI.**

I had already learned from AI that HashMap is useful when frequency counting is required.

That knowledge helped me independently choose HashMap for this problem.

Then, when I encountered an implementation issue, I didn't ask AI to solve the problem for me.

I asked:

> "Can HashMap be iterable?"

That one question helped me discover `keySet()`.

I didn't outsource my thinking.

I used AI to understand something I didn't know.

And that's how I want to continue learning.

As much as understanding how to solve a problem matters, knowing how to implement that solution matters too.

Knowing the right data structure is one part.

Knowing its methods, syntax, and capabilities is another.

Both are important.

I want to make my own observations, understand the problem, choose the appropriate data structure, and build the solution myself.

When I encounter something unfamiliar, I can leverage AI to learn it.

**Use AI to discover the unknown, not to think on your behalf.**

Learn. Understand. Carry that knowledge forward.

---

## Resources

- **LeetCode Problem:** https://leetcode.com/problems/toggle-light-bulbs/
- **My Accepted Solution:** https://leetcode.com/problems/toggle-light-bulbs/solutions/8664315/thinking-in-patterns-track-frequency-to-soa97/

---

## Author

**Ramalingam Jayavelu**

Portfolio: [linga.engineer](https://linga.engineer)  
GitHub: [github.linga.engineer](https://github.linga.engineer)  
LinkedIn: [linkedin.linga.engineer](https://linkedin.linga.engineer)  
LeetCode: [leetcode.linga.engineer](https://leetcode.linga.engineer)  
Blogs: [blogs.linga.engineer](https://blogs.linga.engineer)  
Email: [contact@linga.engineer](mailto:contact@linga.engineer)