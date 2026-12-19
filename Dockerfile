# Fångdjupet web – bygger spelet från grupprepot och webbservern härifrån, allt med javac.

FROM eclipse-temurin:27-jdk AS build

# Vilken gren av grupprepot som byggs.
ARG GAME_REPO=ithsjava26/grupp8-fangdjupet
ARG GAME_REF=main

ADD https://codeload.github.com/${GAME_REPO}/tar.gz/refs/heads/${GAME_REF} /tmp/game.tar.gz
RUN mkdir -p /src/game \
 && tar xzf /tmp/game.tar.gz --strip-components=1 -C /src/game \
 # GitHub skriver commiten i arkivets första block
 && { gzip -dc /tmp/game.tar.gz | head -c 1024 | tr -d '\0' | grep -aoE 'comment=[0-9a-f]{40}' | cut -d= -f2 > /tmp/spel-commit.txt || true; } \
 && javac --release 27 -encoding UTF-8 -d /out/game $(find /src/game/src/main/java -name '*.java')

COPY src /src/web
RUN javac --release 27 -encoding UTF-8 -d /out/web $(find /src/web/main/java -name '*.java') \
 && cp -r /src/web/main/resources/. /out/web/


FROM eclipse-temurin:27-jre

WORKDIR /app
COPY --from=build /out/game /app/game
COPY --from=build /out/web  /app/web
COPY --from=build /tmp/spel-commit.txt /app/spel-commit.txt

ENV GAME_CLASSPATH=/app/game \
    GAME_COMMIT_FILE=/app/spel-commit.txt \
    DATA_DIR=/tmp/fangdjupet-web \
    LANG=C.UTF-8

# Spelen körs inte som root
RUN useradd --system --create-home spel
USER spel

EXPOSE 10000
CMD ["java", "-XX:+UseSerialGC", "-Xmx64m", "-XX:TieredStopAtLevel=1", \
     "-cp", "/app/web", "se.elitrobban.fangdjupet.WebServer"]
