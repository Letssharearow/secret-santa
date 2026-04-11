# Secret Santa with Restrictions
This is the code for this website https://santacombocustomizer.web.app/
It's main purpose is randomly create gifting partners but you can add restrictions e.g. when you dont want your spouse or roomate or the person from last year.


## Guide (also on the website):
### How to Use the Secret Santa Generator
- **Add Participants:** Enter the names of everyone who wants to participate.  
- **Add Restrictions (Optional):** Specify pairs of people who shouldn't be matched (e.g., family, past gift-givers).  
Click on the names to add a restriction, e.g if you want that "Randa" can not gift "Sarah" you have to click on Randa, then Sarah and then on Add Restriction
- **Add Weight (Optional):** With weights you can prioritize restrictions, higher weight means higher priority  
- **Generate Pairings:** Click the "Generate" button to let the algorithm work its magic.  
- **View Results:** See pairings directly or download individual files to share with participants privately.  

### How the Algorithm exactly works
- It starts by creating a random order of names, essentially a random array
- The algorithm then compares this random order to the list of restrictions. Hitting one will add the weight to this particular order it will not stop after hitting a match but sum up all.  
["name1", "name2", "name3"] and Restrictions ["name1", "name2", "name1", "name2", "name1", "name2"] with weight 1 will result in a weight of 1 + 1 + 1 = 3  
["name1", "name2", "name3"] and Restrictions ["name1", "name2", "name3"] with weight 2 will result in a weight of 2 + 2 + 2 = 6  
- if you check "All Permutations" it will go through all permutations step by step and remember the one with the best weight.
- It will exclude duplicates (shifting an array in a circle).
- All pairs are evaluated with all restrictions until one is found with 0 or after running through them all, the one with the least weight is taken (this might take a while)
- if All Permutations is not checked the tool will create a random array of names every time and evaluate it against the restrictions
- if the summed up weight is 0, it will be the result otherwise it will shuffle and try again and after 100 attempts it will increase the threshhold (from 0 to 1, then 1 to 2, etc.). So if you create a restriction for everyone with the weight 1000 you might wait a while
