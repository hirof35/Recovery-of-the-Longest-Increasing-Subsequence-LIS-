# 最長増加部分列（LIS）ソルバー — TypeScript
​長さ N の整数配列 A = (A_1, A_2, \dots, A_N) から、狭義単調増加（A_{i_1} < A_{i_2} < \dots < A_{i_k} かつ i_1 < i_2 < \dots < i_k）を満たす部分列の最大長と、その条件を満たす具体的な部分列の1つを標準入出力（コンソール）から求めて出力する TypeScript プログラムです。
​特徴・アルゴリズム
​計算量: 要素ごとの二分探索（lowerBound）により O(N \log N) で動作し、N \le 2 \times 10^5 の制約でも高速に処理できます。
​経路復元: 末尾要素の最小値を保持する dpTail と対応するインデックス tailIdx、直前の要素のインデックスを記録する prevIdx を用いて、末尾から逆順にたどることで具体的な増加部分列を O(N) で復元します（同じ最大長を満たす部分列が複数ある場合はそのうちの1つを出力します）。
​動作環境・前提条件
​Node.js がインストールされていること
​TypeScript コードを実行できる環境（ts-node、tsx、または tsc でコンパイルした JavaScript など）
​使い方
​標準入力（stdin、ファイル descriptor 0）から空白区切りで N と配列の要素 A_1, \dots, A_N を渡します。
​ts-node で直接実行する場合
echo "6 3 1 4 1 5 9" | npx ts-node lis.ts
ファイルから入力を読み込む場合
npx ts-node lis.ts < input.txt
tsc でビルドして実行する場合
npx tsc lis.ts --target ES2020 --module commonjs
echo "6 3 1 4 1 5 9" | node lis.js
入出力例
​入力例
6 3 1 4 1 5 9
出力例
4
1 4 5 9
※ 長さ 4 の狭義単調増加部分列として 3 4 5 9 なども条件を満たしますが、本実装では 1 4 5 9 が出力されます。
​制約と注意事項
1 \le N \le 2 \times 10^5
2 \le A_i \le 10^9（JavaScript の number は倍精度浮動小数点数であり、10^9 程度の整数値は安全に扱えます）
3 入力が空の場合は何も出力せず終了します。
