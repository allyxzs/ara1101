.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1101 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1101 demo

grafico:
	./bin/ara1101 grafico > assets/grafico.svg

serve:
	./bin/ara1101 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1101 grafico > /tmp/ara1101-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1101-grafico-check.svg
	./bin/ara1101 demo > /dev/null
	./bin/ara1101 guide exemplo/sono.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
